import { ToyModel } from "./toy.model"

export interface OrderModel extends ToyModel{
     toyId: number
        name: string
        permalink: string
        description: string
        targetGroup: string
        productionDate: string
        price: number
        imageUrl: string
        ageGroup: {
            ageGroupId: number
            name: string
            description: string
        }
        type: {
            typeId: number
            name: string
            description: string
        }
        quantity?: number
        status: 'rezervisano' | 'pristiglo' | 'otkazano';
}