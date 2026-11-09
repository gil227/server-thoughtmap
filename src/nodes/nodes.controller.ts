import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { NodesService } from './nodes.service';
import { CreateNodeDto } from './dto/nodes.dto.create';
import { UpdateNodeDto } from './dto/nodes.dto.update';

@Controller('canvases/:canvasId/nodes')
@UseGuards(JwtGuard)
export class NodesController {
  constructor(private nodesService: NodesService) {}

  @Get()
  findAll(@Param('canvasId') canvasId: string) {
    return this.nodesService.findAll(canvasId);
  }

  @Post()
  create(
    @Param('canvasId') canvasId: string,
    @Body()
    body: CreateNodeDto,
  ) {
    return this.nodesService.create(canvasId, body);
  }

  @Patch(':nodeId')
  update(
    @Param('nodeId') nodeId: string,
    @Body()
    body: UpdateNodeDto,
  ) {
    return this.nodesService.update(nodeId, body);
  }

  @Delete(':nodeId')
  remove(@Param('nodeId') nodeId: string) {
    return this.nodesService.remove(nodeId);
  }
}
