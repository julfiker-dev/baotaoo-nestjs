import { FlashSaleService } from "../flash-sale/flash-sale.service";
import { Product } from "../products/models/product.model";
import type { GuestWishlistDto } from './dto/guest-wishlist.dto';
import type { ToggleWishlistDto } from './dto/toggle-wishlist.dto';
import { Wishlist } from './models/wishlist.model';
export declare class WishlistService {
    private readonly wishlistModel;
    private readonly productModel;
    private readonly flashSaleService;
    constructor(wishlistModel: typeof Wishlist, productModel: typeof Product, flashSaleService: FlashSaleService);
    findAll(userId: number): Promise<{
        message: string;
        data: any[];
    }>;
    findGuest({ product_ids }: GuestWishlistDto): Promise<{
        message: string;
        data: any[];
    }>;
    toggle(userId: number, { product_id }: ToggleWishlistDto): Promise<{
        message: string;
        data: {
            product_id: number;
            wishlisted: boolean;
        };
    }>;
    private readonly productAttributes;
    private readonly productInclude;
}
