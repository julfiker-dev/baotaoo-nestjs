import { FlashSaleService } from "../flash-sale/flash-sale.service";
import { ProductVariant } from "../products/models/product-variant.model";
import { Product } from "../products/models/product.model";
import type { CartItemDto, GuestCartDto, UpdateCartQuantityDto } from './dto/cart-item.dto';
import { Cart } from './models/cart.model';
export declare class CartService {
    private readonly cartModel;
    private readonly productModel;
    private readonly variantModel;
    private readonly flashSaleService;
    constructor(cartModel: typeof Cart, productModel: typeof Product, variantModel: typeof ProductVariant, flashSaleService: FlashSaleService);
    findAll(userId: number): Promise<{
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
    findGuest({ items }: GuestCartDto): Promise<{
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
    add(userId: number, { product_id, value_ids, quantity }: CartItemDto): Promise<{
        message: string;
        data: Cart;
    }>;
    updateQuantity(userId: number, id: number, { quantity }: UpdateCartQuantityDto): Promise<{
        message: string;
        data: Cart;
    }>;
    remove(userId: number, id: number): Promise<{
        message: string;
        data: null;
    }>;
    clear(userId: number): Promise<{
        message: string;
        data: null;
    }>;
    private assertStock;
}
