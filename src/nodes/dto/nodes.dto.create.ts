import { IsIn, IsNumber, IsObject } from 'class-validator';
import { NODE_TYPES } from '../nodes.types';
import type { NodeContent, NodeType } from '../nodes.types';

export class CreateNodeDto {
  @IsIn(NODE_TYPES)
  type: NodeType;

  @IsObject()
  content: NodeContent;

  @IsNumber()
  positionX: number;

  @IsNumber()
  positionY: number;

  @IsNumber()
  width: number;

  @IsNumber()
  height: number;
}
