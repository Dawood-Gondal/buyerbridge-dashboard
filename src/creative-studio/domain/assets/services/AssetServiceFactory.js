import { AssetApiService } from './api/AssetApiService';

export class AssetServiceFactory {
    static createApiAssetService() {
        return new AssetApiService();
    }
}