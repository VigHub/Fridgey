export interface FoodItemType {
    id: number;
    name: string;
    expirDate: Date | null;
    category: string;
}

export interface FormData {
    name: string;
    expirDate: Date | null;
    category: string;
}