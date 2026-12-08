import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';

const BUCKET = 'image-type-resource';

@Injectable()
export class StorageService {
  private client = createClient(
    process.env.SUPABASE_URL ?? '',
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
  );

  /*
   * 이미지 업로드용 서명 URL 발급
   * @return uploadUrl 클라이언트가 PUT으로 업로드할 일회용 주소, url 업로드 후 노드 content.url에 저장할 공개 주소
   * */
  async createImageUploadUrl(userId: string, canvasId: string) {
    const path = `${userId}/${canvasId}/${randomUUID()}.webp`;
    const bucket = this.client.storage.from(BUCKET);

    const { data, error } = await bucket.createSignedUploadUrl(path);
    if (error) {
      throw new InternalServerErrorException('업로드 URL 발급 실패');
    }

    const { data: pub } = bucket.getPublicUrl(path);
    return { uploadUrl: data.signedUrl, url: pub.publicUrl };
  }
}
