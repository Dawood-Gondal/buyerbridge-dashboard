import { LayeredDesignerApiService } from './api/LayeredDesignerApiService';

export class LayeredDesignerServiceFactory {
    static createApiLayeredDesignerService() {
        return new LayeredDesignerApiService();
    }
}