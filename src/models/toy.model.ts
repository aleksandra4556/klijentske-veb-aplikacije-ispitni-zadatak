export interface Review {
  user: string;
  rating: number; 
  comment: string;
}

export interface ToyModel{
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
        reviews?: Review[];
        status: 'rezervisano' | 'pristiglo' | 'otkazano';
        
}