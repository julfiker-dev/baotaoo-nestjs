export declare class CartItemDto {
    product_id: number;
    value_ids?: number[];
    quantity: number;
}
export declare class UpdateCartQuantityDto {
    quantity: number;
}
export declare class GuestCartDto {
    items: CartItemDto[];
}
