export declare enum OrderStatus {
    PENDING = "pending",
    ACCEPTED = "accepted",
    PACKED = "packed",
    SHIPPED = "shipped",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}
export declare enum OrderType {
    CUSTOMER = "customer",
    GUEST = "guest"
}
export declare enum PaymentMethod {
    COD = "cod",
    BKASH = "bkash",
    ONLINE = "online"
}
export declare enum PaymentStatus {
    UNPAID = "unpaid",
    PAID = "paid",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare const ORDER_NO_OFFSET = 10000000;
export declare const toOrderNo: (id: number) => string;
