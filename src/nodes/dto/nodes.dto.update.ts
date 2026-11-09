import { IsNumber, IsObject, IsOptional } from 'class-validator';
import type { NodeContent } from '../nodes.types';

export class UpdateNodeDto {
  @IsOptional()
  @IsObject()
  content?: NodeContent;

  @IsOptional()
  @IsNumber()
  positionX?: number;

  @IsOptional()
  @IsNumber()
  positionY?: number;

  @IsOptional()
  @IsNumber()
  width?: number;

  @IsOptional()
  @IsNumber()
  height?: number;
}
