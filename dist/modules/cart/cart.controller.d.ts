import { CartItemDto, GuestCartDto, UpdateCartQuantityDto } from './dto/cart-item.dto';
import { CartService } from './cart.service';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    findAll(userId: string): Promise<{
        message: string;
        data: {
            id: number | null;
            key: string;
            product_id: any;
            value_ids: number[];
            quantity: number;
            options: any;
            selling_price: any;
            offer_price: any;
            offer: any;
            flash_offer: number | null;
            image: any;
            product: any;
        }[];
    }>;
    add(userId: string, dto: CartItemDto): Promise<{
        message: string;
        data: import("./models/cart.model").Cart;
    }>;
    updateQuantity(userId: string, id: number, dto: UpdateCartQuantityDto): Promise<{
        message: string;
        data: import("./models/cart.model").Cart;
    }>;
    remove(userId: string, id: number): Promise<{
        message: string;
        data: null;
    }>;
    clear(userId: string): Promise<{
        message: string;
        data: null;
    }>;
    findGuest(dto: GuestCartDto): Promise<{
        message: string;
        data: {
            id: number | null;
            key: string;
            product_id: any;
            value_ids: number[];
            quantity: number;
            options: any;
            selling_price: any;
            offer_price: any;
            offer: any;
            flash_offer: number | null;
            image: any;
            product: any;
        }[];
    }>;
}
