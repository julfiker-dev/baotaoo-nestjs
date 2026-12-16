import { Model } from 'sequelize-typescript';
export declare class Category extends Model {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    is_active: boolean;
    parent_id: number | null;
    parent?: Category;
    children?: Category[];
    created_at: Date;
    updated_at: Date;
}
