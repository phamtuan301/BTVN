export  interface Cart {
    id: number;
    name: string;
    price: number;
    status: 'Đã thanh toán' | 'Chưa thanh toán';
}