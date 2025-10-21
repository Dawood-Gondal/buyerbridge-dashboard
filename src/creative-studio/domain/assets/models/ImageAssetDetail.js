import { BaseAssetDetail } from './BaseAssetDetail';

export class ImageAssetDetail extends BaseAssetDetail {
    file = {};
    constructor({ id, type, name, thumbnail, categories, expires_at, ownership, transparent,  file, created_at, user }) {
        super({ id, type, name, thumbnail, categories, expires_at, ownership, file, created_at, user });
        this.isTransparent = transparent;
    }
}
