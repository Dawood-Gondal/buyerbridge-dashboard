import { FileApiService } from './api/FileApiService';

export class FileServiceFactory {
    static createApiFileService() {
        return new FileApiService();
    }
}