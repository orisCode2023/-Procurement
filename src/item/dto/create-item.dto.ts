export class CreateItemDto {
    id: number;
    name: string;
    type: string;
    quantity: number;
    pricePerUnit: number;
    hasImage: boolean;
}
