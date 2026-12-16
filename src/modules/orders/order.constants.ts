
export enum OrderStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  PACKED = 'packed',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}


export enum OrderType {
  CUSTOMER = 'customer',
  GUEST = 'guest',
}

export enum PaymentMethod {
  COD = 'cod',
  BKASH = 'bkash',
  ONLINE = 'online',
}


export enum PaymentStatus {
  UNPAID = 'unpaid',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}


export const ORDER_NO_OFFSET = 10_000_000;
export const toOrderNo = (id: number) => `SB${ORDER_NO_OFFSET + id}`;
