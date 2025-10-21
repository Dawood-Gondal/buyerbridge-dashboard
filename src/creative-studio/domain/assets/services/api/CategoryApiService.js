import { HttpFactory } from '@/creative-studio/domain/common/services/http/HttpFactory';
import { FindCategoriesMapper } from './mappers/FindCategoriesMapper';
import { FIND_CATEGORIES_PATH } from '@/creative-studio/domain/assets/services/routes';


export class CategoryApiService {

    constructor() {
        this.httpClient = HttpFactory.createClient();
    }

    async findCategories() {
        const requestParams = FindCategoriesMapper.toRequest();
        const { data: categoryResources } = await this.httpClient.get(FIND_CATEGORIES_PATH, { params: requestParams });
        return categoryResources.map(FindCategoriesMapper.toDomain);
    }

}