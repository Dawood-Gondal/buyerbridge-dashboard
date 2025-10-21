import { ImageAssetDetail } from '@/creative-studio/domain/assets/models/ImageAssetDetail';

export class ImageAssetDetailMapper {
    static toDomain(assetResource) {
        const { id, type, name, thumbnail, categories, expires_at, ownership, transparent, created_at, user, file } = assetResource;

        const imageAssetDetail = new ImageAssetDetail({ id, type, name, thumbnail, categories, expires_at, ownership, transparent, created_at, user, file });

        if (file) {
            imageAssetDetail.file = file;
        }

        return imageAssetDetail;
    }
}
