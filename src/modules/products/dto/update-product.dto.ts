import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional } from 'class-validator';
import { ParseJson } from '@/common/utils/form-data.util';
import { CreateProductDto } from './create-product.dto';

/**
 * Partial update. New `images` files are appended to the gallery.
 * Sending `variations` / `variants` replaces that whole list (send `[]` to clear it);
 * existing variant/value images are kept by sending their URL in `image`.
 */
export class UpdateProductDto extends PartialType(CreateProductDto) {
  @ApiPropertyOptional({
    type: 'string',
    example: '[3,4]',
    description: 'Gallery image ids to delete (JSON array or comma separated)',
  })
  @ParseJson()
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  remove_image_ids?: number[];

  @ApiPropertyOptional({
    type: 'string',
    example: '[5,3,4]',
    description:
      'Gallery image ids in their new order (new uploads go after these)',
  })
  @ParseJson()
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  image_order?: number[];
}
