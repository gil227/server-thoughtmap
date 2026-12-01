import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CanvasesService } from '../canvases/canvases.service';
import { Nodes } from './nodes.entity';
import { NodesService } from './nodes.service';

describe('NodesService', () => {
  let service: NodesService;

  const repository = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
  };
  const canvasesService = { findOne: jest.fn() };

  const createDto = {
    type: 'text' as const,
    content: { title: '제목' },
    positionX: 0,
    positionY: 0,
    width: 200,
    height: 100,
  };
  const ownedWhere = {
    where: { id: 'node', canvasId: 'canvas', canvas: { user: { id: 'user' } } },
  };

  beforeEach(async () => {
    jest.resetAllMocks();
    repository.create.mockImplementation((value: unknown) => value);
    repository.save.mockImplementation((value: unknown) =>
      Promise.resolve(value),
    );

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NodesService,
        { provide: getRepositoryToken(Nodes), useValue: repository },
        { provide: CanvasesService, useValue: canvasesService },
      ],
    }).compile();

    service = module.get<NodesService>(NodesService);
  });

  describe('캔버스 주인', () => {
    it('노드를 조회한다', async () => {
      repository.find.mockResolvedValue([{ id: 'node' }]);

      await expect(service.findAll('canvas', 'user')).resolves.toEqual([
        { id: 'node' },
      ]);
      expect(canvasesService.findOne).toHaveBeenCalledWith('canvas', 'user');
    });

    it('노드를 생성한다', async () => {
      await expect(
        service.create('canvas', 'user', createDto),
      ).resolves.toEqual({ canvasId: 'canvas', ...createDto });
      expect(canvasesService.findOne).toHaveBeenCalledWith('canvas', 'user');
    });

    it('수정 시 content를 통째로 교체한다', async () => {
      repository.findOne.mockResolvedValue({
        id: 'node',
        type: 'text',
        content: { title: '제목', body: '본문' },
      });

      const result = await service.update('canvas', 'node', 'user', {
        content: { title: '제목' },
      });

      expect(result.content).toEqual({ title: '제목' });
      expect(repository.findOne).toHaveBeenCalledWith(ownedWhere);
    });

    it('노드를 삭제한다', async () => {
      const node = { id: 'node' };
      repository.findOne.mockResolvedValue(node);

      await service.remove('canvas', 'node', 'user');

      expect(repository.findOne).toHaveBeenCalledWith(ownedWhere);
      expect(repository.remove).toHaveBeenCalledWith(node);
    });
  });

  describe('캔버스 주인이 아니거나 캔버스가 다른 경우', () => {
    beforeEach(() => {
      canvasesService.findOne.mockRejectedValue(new NotFoundException());
      repository.findOne.mockResolvedValue(null);
    });

    it('조회를 막는다', async () => {
      await expect(service.findAll('canvas', 'other')).rejects.toThrow(
        NotFoundException,
      );
      expect(repository.find).not.toHaveBeenCalled();
    });

    it('생성을 막는다', async () => {
      await expect(
        service.create('canvas', 'other', createDto),
      ).rejects.toThrow(NotFoundException);
      expect(repository.save).not.toHaveBeenCalled();
    });

    it('수정을 막는다', async () => {
      await expect(
        service.update('canvas', 'node', 'other', { positionX: 1 }),
      ).rejects.toThrow(NotFoundException);
      expect(repository.save).not.toHaveBeenCalled();
    });

    it('삭제를 막는다', async () => {
      await expect(service.remove('canvas', 'node', 'other')).rejects.toThrow(
        NotFoundException,
      );
      expect(repository.remove).not.toHaveBeenCalled();
    });
  });
});
