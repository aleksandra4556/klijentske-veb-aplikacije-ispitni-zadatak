import { OrderModel } from "./order.model";

export interface UserModel{
    name:string,
    lastName: string,
    phone:string,
    addres:string,
    favouriteToy: string,
    email: string,
    password: string,
    orders: OrderModel[];

}