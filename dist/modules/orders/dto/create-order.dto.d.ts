import { CartItemDto } from "../../cart/dto/cart-item.dto";
import { PaymentMethod } from '../order.constants';
export declare class CreateOrderDto {
    name: string;
    phone: string;
    email: string;
    address: string;
    division: string;
    district: string;
    thana: string;
    note?: string;
    payment_method?: PaymentMethod;
}
export declare class CreateGuestOrderDto extends CreateOrderDto {
    items: CartItemDto[];
}
