var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { throwFieldError } from "../../common/utils/app-error.js";
import { paginationMeta, paginationOptions, } from "../../common/utils/pagination.util.js";
import { VariationType } from "../products/product.constants.js";
import { StorageService } from "../../shared/storage/storage.service.js";
import { Variation } from "./models/variation.model.js";
import { VariationValue } from "./models/variation-value.model.js";
const valueImageField = (j) => `value_image_${j}`;
const values_include = {
    model: VariationValue,
    as: 'values',
    attributes: ['id', 'label', 'color', 'image', 'sort_order'],
    separate: true,
    order: [['sort_order', 'ASC']],
};
let VariationsService = class VariationsService {
    constructor(variationModel, valueModel, sequelize, storageService) {
        this.variationModel = variationModel;
        this.valueModel = valueModel;
        this.sequelize = sequelize;
        this.storageService = storageService;
    }
    async create(dto, files = []) {
        await this.ensureUniqueName(dto.name);
        const images = await this.uploadFiles(files);
        this.validateValues(dto, images);
        try {
            const id = await this.sequelize.transaction(async (transaction) => {
                const variation = await this.variationModel.create({ name: dto.name, type: dto.type }, { transaction });
                await this.valueModel.bulkCreate(this.toValueRows(variation.id, dto, images), {
                    transaction,
                });
                return variation.id;
            });
            const { data } = await this.findOne(id);
            return { message: 'Variation created successfully', data };
        }
        catch (error) {
            void this.removeFiles([...images.values()]);
            throw error;
        }
    }
    async findAll(query) {
        const { page, limit, search } = query;
        const { rows, count } = await this.variationModel.findAndCountAll({
            where: search ? { name: { [Op.like]: `%${search}%` } } : {},
            include: [values_include],
            ...paginationOptions(page, limit),
        });
        return {
            message: 'Variations fetched successfully',
            data: rows,
            meta: paginationMeta(page, limit, count),
        };
    }
    async findOne(id) {
        const variation = await this.variationModel.findByPk(id, {
            include: [values_include],
        });
        if (!variation)
            throw new NotFoundException('Variation not found');
        return { message: 'Variation fetched successfully', data: variation };
    }
    async update(id, dto, files = []) {
        const { data: variation } = await this.findOne(id);
        await this.ensureUniqueName(dto.name, id);
        const images = await this.uploadFiles(files);
        this.validateValues(dto, images);
        const oldImages = (variation.values ?? [])
            .map((value) => value.image)
            .filter((url) => !!url);
        try {
            await this.sequelize.transaction(async (transaction) => {
                await variation.update({ name: dto.name, type: dto.type }, { transaction });
                await this.valueModel.destroy({
                    where: { variation_id: id },
                    transaction,
                });
                await this.valueModel.bulkCreate(this.toValueRows(id, dto, images), {
                    transaction,
                });
            });
        }
        catch (error) {
            void this.removeFiles([...images.values()]);
            throw error;
        }
        const { data } = await this.findOne(id);
        const kept = new Set((data.values ?? []).map((value) => value.image));
        void this.removeFiles(oldImages.filter((url) => !kept.has(url)));
        return { message: 'Variation updated successfully', data };
    }
    async remove(id) {
        const { data: variation } = await this.findOne(id);
        await variation.destroy();
        void this.removeFiles((variation.values ?? [])
            .map((value) => value.image)
            .filter((url) => !!url));
        return { message: 'Variation deleted successfully', data: null };
    }
    async ensureUniqueName(name, exceptId) {
        const exists = await this.variationModel.findOne({
            where: { name, ...(exceptId && { id: { [Op.ne]: exceptId } }) },
        });
        if (exists) {
            throwFieldError('Variation already exists', [
                { field: 'name', message: 'A variation with this name already exists' },
            ]);
        }
    }
    validateValues(dto, images) {
        const errors = dto.values.flatMap((value, j) => {
            if (dto.type === VariationType.COLOR && !value.color) {
                return [
                    {
                        field: `values.${j}.color`,
                        message: `"${value.label}" needs a color`,
                    },
                ];
            }
            if (dto.type === VariationType.IMAGE &&
                !images.has(valueImageField(j)) &&
                !value.image) {
                return [
                    {
                        field: `values.${j}.image`,
                        message: `"${value.label}" needs an image`,
                    },
                ];
            }
            return [];
        });
        if (errors.length) {
            void this.removeFiles([...images.values()]);
            throwFieldError(errors[0].message, errors);
        }
    }
    toValueRows(variationId, dto, images) {
        return dto.values.map((value, j) => ({
            variation_id: variationId,
            label: value.label,
            color: dto.type === VariationType.COLOR ? (value.color ?? null) : null,
            image: dto.type === VariationType.IMAGE
                ? (images.get(valueImageField(j)) ?? value.image ?? null)
                : null,
            sort_order: j,
        }));
    }
    async uploadFiles(files) {
        const results = await Promise.all(files.map((file) => this.storageService.upload('variations', file)));
        return new Map(files.map((file, i) => [file.fieldname, results[i].url]));
    }
    removeFiles(urls) {
        return Promise.all(urls.map((url) => this.storageService.remove(url)));
    }
};
VariationsService = __decorate([
    Injectable(),
    __param(0, InjectModel(Variation)),
    __param(1, InjectModel(VariationValue)),
    __metadata("design:paramtypes", [Object, Object, Sequelize,
        StorageService])
], VariationsService);
export { VariationsService };
//# sourceMappingURL=variations.service.js.map