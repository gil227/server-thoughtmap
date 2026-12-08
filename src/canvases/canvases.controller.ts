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
import { CanvasesService } from './canvases.service';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { StorageService } from '../storage/storage.service';

type JwtRequest = { user: { sub: string } };

@Controller('canvases')
@UseGuards(JwtGuard)
export class CanvasesController {
  constructor(
    private canvasesService: CanvasesService,
    private storageService: StorageService,
  ) {}

  @Get()
  findAll(@Request() req: JwtRequest) {
    return this.canvasesService.findAll(req.user.sub);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: JwtRequest) {
    return this.canvasesService.findOne(id, req.user.sub);
  }

  @Post()
  create(@Body() body: { title: string }, @Request() req: JwtRequest) {
    return this.canvasesService.create(req.user.sub, body.title);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: { title: string },
    @Request() req: JwtRequest,
  ) {
    return this.canvasesService.update(id, req.user.sub, body.title);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: JwtRequest) {
    return this.canvasesService.remove(id, req.user.sub);
  }

  //이미지 업로드용 서명 URL 발급 (캔버스 주인만)
  @Post(':id/images/upload-url')
  async createImageUploadUrl(
    @Param('id') id: string,
    @Request() req: JwtRequest,
  ) {
    await this.canvasesService.findOne(id, req.user.sub);
    return this.storageService.createImageUploadUrl(req.user.sub, id);
  }
}
