import { GuestWishlistDto } from './dto/guest-wishlist.dto';
import { ToggleWishlistDto } from './dto/toggle-wishlist.dto';
import { WishlistService } from './wishlist.service';
export declare class WishlistController {
    private readonly wishlistService;
    constructor(wishlistService: WishlistService);
    findAll(userId: string): Promise<{
        message: string;
        data: any[];
    }>;
    toggle(userId: string, dto: ToggleWishlistDto): Promise<{
        message: string;
        data: {
            product_id: number;
            wishlisted: boolean;
        };
    }>;
    findGuest(dto: GuestWishlistDto): Promise<{
        message: string;
        data: any[];
    }>;
}
