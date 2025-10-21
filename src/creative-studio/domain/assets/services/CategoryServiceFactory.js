import { CategoryApiService } from './api/CategoryApiService';

export class CategoryServiceFactory {
    static createApiCategoryService() {
        return new CategoryApiService();
    }
}