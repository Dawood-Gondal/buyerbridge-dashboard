import { LayeredDesigner } from '@/creative-studio/domain/layered-designer/models/LayeredDesigner';

export class LayeredDesignerMapper {
    static toDomain(layeredDesignerResource) {
        const { id } = layeredDesignerResource;

        return new LayeredDesigner(id);
    }
}