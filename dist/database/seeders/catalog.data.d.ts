export interface CategorySeed {
    name: string;
    image: string;
    children?: {
        name: string;
        image: string;
    }[];
}
export interface BrandSeed {
    name: string;
    logo: string;
}
export interface ProductSeed {
    name: string;
    brand: string;
    categories: string[];
    short_description: string;
    description: string;
    purchase_price: number;
    selling_price: number;
    offer?: number;
    stock: number;
    images: string[];
}
export declare const categories: CategorySeed[];
export declare const brands: BrandSeed[];
export declare const products: ProductSeed[];
