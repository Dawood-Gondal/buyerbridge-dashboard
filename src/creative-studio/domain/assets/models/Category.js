
export class Category {
    constructor({ id, name, editable, children }) {
        this.id = id;
        this.name = name;
        this.editable = editable;
        this.children = children;
    }
}