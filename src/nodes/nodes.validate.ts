import { BadRequestException } from '@nestjs/common';
import type { NodeType } from './nodes.types';

const isString = (v: unknown): v is string => typeof v === 'string';

export function validateNodeContent(type: NodeType, content: unknown): void {
  const c = content as Record<string, unknown>;

  if (!isString(c.title)) {
    throw new BadRequestException('content.title은 문자열이어야 합니다');
  }

  if (type === 'text') {
    if (c.body !== undefined && !isString(c.body)) {
      throw new BadRequestException('content.body는 문자열이어야 합니다');
    }
    return;
  }

  if (type === 'list') {
    if (!Array.isArray(c.items)) {
      throw new BadRequestException('content.items는 배열이어야 합니다');
    }
    const valid = c.items.every((item: unknown) => {
      const i = item as Record<string, unknown>;
      return (
        typeof item === 'object' &&
        item !== null &&
        isString(i.label) &&
        (i.value === undefined || isString(i.value))
      );
    });
    if (!valid) {
      throw new BadRequestException('content.items 형식이 올바르지 않습니다');
    }
    return;
  }

  if (type === 'image') {
    if (!isString(c.url)) {
      throw new BadRequestException('content.url은 문자열이어야 합니다');
    }
    if (typeof c.ratio !== 'number' || c.ratio <= 0) {
      throw new BadRequestException('content.ratio는 0보다 큰 숫자여야 합니다');
    }
  }
}
