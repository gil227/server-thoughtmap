import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Nodes } from './nodes.entity';
import { CreateNodeDto } from './dto/nodes.dto.create';
import { validateNodeContent } from './nodes.validate';
import { UpdateNodeDto } from './dto/nodes.dto.update';
import { CanvasesService } from '../canvases/canvases.service';

@Injectable()
export class NodesService {
  constructor(
    @InjectRepository(Nodes)
    private nodesRepository: Repository<Nodes>,
    private canvasesService: CanvasesService,
  ) {}

  async findAll(canvasId: string, userId: string): Promise<Nodes[]> {
    // 캔버스 주인이 아니면 404
    await this.canvasesService.findOne(canvasId, userId);
    return this.nodesRepository.find({
      where: { canvasId },
    });
  }

  async create(
    canvasId: string,
    userId: string,
    dto: CreateNodeDto,
  ): Promise<Nodes> {
    await this.canvasesService.findOne(canvasId, userId);
    validateNodeContent(dto.type, dto.content);
    const node = this.nodesRepository.create({
      canvasId,
      ...dto,
    });
    return this.nodesRepository.save(node);
  }

  async update(
    canvasId: string,
    nodeId: string,
    userId: string,
    dto: UpdateNodeDto,
  ): Promise<Nodes> {
    const node = await this.findOwnedNode(canvasId, nodeId, userId);
    if (dto.content !== undefined) validateNodeContent(node.type, dto.content);
    Object.assign(node, dto);
    return this.nodesRepository.save(node);
  }

  async remove(
    canvasId: string,
    nodeId: string,
    userId: string,
  ): Promise<void> {
    const node = await this.findOwnedNode(canvasId, nodeId, userId);
    await this.nodesRepository.remove(node);
  }

  // 노드가 해당 캔버스에 속하고, 그 캔버스의 주인인 경우에만 반환
  private async findOwnedNode(
    canvasId: string,
    nodeId: string,
    userId: string,
  ): Promise<Nodes> {
    const node = await this.nodesRepository.findOne({
      where: { id: nodeId, canvasId, canvas: { user: { id: userId } } },
    });
    if (!node) throw new NotFoundException('노드를 찾을 수 없습니다');
    return node;
  }
}
