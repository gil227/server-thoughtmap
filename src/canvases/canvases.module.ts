import { Module } from '@nestjs/common';
import { CanvasesService } from './canvases.service';
import { CanvasesController } from './canvases.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Canvas } from './canvas.entity';
import { AuthModule } from '../auth/auth.module';
import { StorageService } from '../storage/storage.service';

@Module({
  imports: [TypeOrmModule.forFeature([Canvas]), AuthModule],
  providers: [CanvasesService, StorageService],
  controllers: [CanvasesController],
  exports: [CanvasesService],
})
export class CanvasesModule {}
