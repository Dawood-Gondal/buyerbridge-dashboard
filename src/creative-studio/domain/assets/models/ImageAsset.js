import { BaseAsset } from './BaseAsset';

export class ImageAsset extends BaseAsset {
    file= {};
    constructor(id, type, name, thumbnail, file_id) {
        super(id, type, name, thumbnail);
        this.fileId = file_id;
    }
}