export type TUserData = {
    payment: string;
    address: string;
    email: string;
    phone: string;
}

export type TProductItem = {
    id: string;
    description: string;
    image: string;
    price: number;
    title: string;
    category: string;
}

export type TCatalog = {
    total: number;
    items: TProductItem[];
}

export type TBasket = {
    total: number;
    items: string[];
}

export type TOrder = TBasket & TUserData;