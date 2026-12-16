import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op, type Includeable } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { throwFieldError } from '@/common/utils/app-error';
import {
  paginationMeta,
  paginationOptions,
} from '@/common/utils/pagination.util';
import { VariationType } from '@/modules/products/product.constants';
import { StorageService } from '@/shared/storage/storage.service';
import type { CreateVariationDto } from './dto/create-variation.dto';
import type { QueryVariationDto } from './dto/query-variation.dto';
import { Variation } from './models/variation.model';
import { VariationValue } from './models/variation-value.model';

type UploadedFile = any;

const valueImageField = (j: number) => `value_image_${j}`;

const values_include: Includeable = {
  model: VariationValue,
  as: 'values',
  attributes: ['id', 'label', 'color', 'image', 'sort_order'],
  separate: true,
  order: [['sort_order', 'ASC']],
};

@Injectable()
export class VariationsService {
  constructor(
    @InjectModel(Variation) private readonly variationModel: typeof Variation,
    @InjectModel(VariationValue)
    private readonly valueModel: typeof VariationValue,
    private readonly sequelize: Sequelize,
    private readonly storageService: StorageService,
  ) {}

  async create(dto: CreateVariationDto, files: UploadedFile[] = []) {
    await this.ensureUniqueName(dto.name);
    const images = await this.uploadFiles(files);
    this.validateValues(dto, images);

    try {
      const id = await this.sequelize.transaction(async (transaction) => {
        const variation = await this.variationModel.create(
          { name: dto.name, type: dto.type },
          { transaction },
        );
        await this.valueModel.bulkCreate(
          this.toValueRows(variation.id, dto, images),
          {
            transaction,
          },
        );
        return variation.id;
      });

      const { data } = await this.findOne(id);
      return { message: 'Variation created successfully', data };
    } catch (error) {
      void this.removeFiles([...images.values()]);
      throw error;
    }
  }

  async findAll(query: QueryVariationDto) {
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

  async findOne(id: number) {
    const variation = await this.variationModel.findByPk(id, {
      include: [values_include],
    });
    if (!variation) throw new NotFoundException('Variation not found');
    return { message: 'Variation fetched successfully', data: variation };
  }

  async update(
    id: number,
    dto: CreateVariationDto,
    files: UploadedFile[] = [],
  ) {
    const { data: variation } = await this.findOne(id);
    await this.ensureUniqueName(dto.name, id);
    const images = await this.uploadFiles(files);
    this.validateValues(dto, images);

    const oldImages = (variation.values ?? [])
      .map((value) => value.image)
      .filter((url): url is string => !!url);

    try {
      await this.sequelize.transaction(async (transaction) => {
        await variation.update(
          { name: dto.name, type: dto.type },
          { transaction },
        );
        await this.valueModel.destroy({
          where: { variation_id: id },
          transaction,
        });
        await this.valueModel.bulkCreate(this.toValueRows(id, dto, images), {
          transaction,
        });
      });
    } catch (error) {
      void this.removeFiles([...images.values()]);
      throw error;
    }

    const { data } = await this.findOne(id);
    const kept = new Set((data.values ?? []).map((value) => value.image));
    void this.removeFiles(oldImages.filter((url) => !kept.has(url)));

    return { message: 'Variation updated successfully', data };
  }

  async remove(id: number) {
    const { data: variation } = await this.findOne(id);
    await variation.destroy();

    void this.removeFiles(
      (variation.values ?? [])
        .map((value) => value.image)
        .filter((url): url is string => !!url),
    );

    return { message: 'Variation deleted successfully', data: null };
  }

  // ───────────────────────────── helpers ─────────────────────────────
  private async ensureUniqueName(name: string, exceptId?: number) {
    const exists = await this.variationModel.findOne({
      where: { name, ...(exceptId && { id: { [Op.ne]: exceptId } }) },
    });
    if (exists) {
      throwFieldError('Variation already exists', [
        { field: 'name', message: 'A variation with this name already exists' },
      ]);
    }
  }

  private validateValues(dto: CreateVariationDto, images: Map<string, string>) {
    const errors = dto.values.flatMap((value, j) => {
      if (dto.type === VariationType.COLOR && !value.color) {
        return [
          {
            field: `values.${j}.color`,
            message: `"${value.label}" needs a color`,
          },
        ];
      }
      if (
        dto.type === VariationType.IMAGE &&
        !images.has(valueImageField(j)) &&
        !value.image
      ) {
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

  private toValueRows(
    variationId: number,
    dto: CreateVariationDto,
    images: Map<string, string>,
  ) {
    return dto.values.map((value, j) => ({
      variation_id: variationId,
      label: value.label,
      color: dto.type === VariationType.COLOR ? (value.color ?? null) : null,
      image:
        dto.type === VariationType.IMAGE
          ? (images.get(valueImageField(j)) ?? value.image ?? null)
          : null,
      sort_order: j,
    }));
  }

  /** field name → stored url */
  private async uploadFiles(files: UploadedFile[]) {
    const results = await Promise.all(
      files.map((file) => this.storageService.upload('variations', file)),
    );
    return new Map(
      files.map((file, i) => [file.fieldname as string, results[i].url]),
    );
  }

  private removeFiles(urls: string[]) {
    return Promise.all(urls.map((url) => this.storageService.remove(url)));
  }
}
