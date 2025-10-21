
export class BaseAssetDetail {

    constructor({ id, type, name, thumbnail, categories, expires_at, ownership, file, created_at , user }) {
        this.id = id;
        this.type = type;
        this.name = name;
        this.thumbnail = thumbnail;
        this.categories = categories;
        this.expiresAt = expires_at;
        this.ownership = ownership;
        this.file = file;
        this.createdAt = created_at;
        this.user = user;
    }
}