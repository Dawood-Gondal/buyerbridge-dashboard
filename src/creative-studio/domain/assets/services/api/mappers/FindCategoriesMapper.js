import { Category } from '../../../models/Category';

export class FindCategoriesMapper {
    static toRequest() {
        // TODO: Ask for real categories filters
        return {
            agencyId: 'id',
            order: 'order',
            userId: 'userId'
        };
    }

    static toDomain(categoriesResource) {
        const categories = new Category(categoriesResource);
        return categories;
    }
}
