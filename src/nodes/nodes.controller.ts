import {
  Body,
  Controller,
  Request,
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

type JwtRequest = { user: { sub: string } };

@Controller('canvases/:canvasId/nodes')
@UseGuards(JwtGuard)
export class NodesController {
  constructor(private nodesService: NodesService) {}

  @Get()
  findAll(@Param('canvasId') canvasId: string, @Request() req: JwtRequest) {
    return this.nodesService.findAll(canvasId, req.user.sub);
  }

  @Post()
  create(
    @Param('canvasId') canvasId: string,
    @Body()
    body: CreateNodeDto,
    @Request() req: JwtRequest,
  ) {
    return this.nodesService.create(canvasId, req.user.sub, body);
  }

  @Patch(':nodeId')
  update(
    @Param('canvasId') canvasId: string,
    @Param('nodeId') nodeId: string,
    @Body()
    body: UpdateNodeDto,
    @Request() req: JwtRequest,
  ) {
    return this.nodesService.update(canvasId, nodeId, req.user.sub, body);
  }

  @Delete(':nodeId')
  remove(
    @Param('canvasId') canvasId: string,
    @Param('nodeId') nodeId: string,
    @Request() req: JwtRequest,
  ) {
    return this.nodesService.remove(canvasId, nodeId, req.user.sub);
  }
}
