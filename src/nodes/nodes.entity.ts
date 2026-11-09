import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Canvas } from '../canvases/canvas.entity';
import { NODE_TYPES } from './nodes.types';
import type { NodeType, NodeContent } from './nodes.types';

@Entity('nodes')
export class Nodes {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Canvas)
  @JoinColumn({ name: 'canvas_id' })
  canvas: Canvas;

  @Column({ name: 'canvas_id' })
  canvasId: string;

  @Column({ type: 'enum', enum: NODE_TYPES })
  type: NodeType;

  @Column({ type: 'jsonb' })
  content: NodeContent;

  @Column({ type: 'float' })
  positionX: number;

  @Column({ type: 'float' })
  positionY: number;

  @Column({ type: 'float' })
  width: number;

  @Column({ type: 'float' })
  height: number;

  @CreateDateColumn()
  createdAt: Date;
}
