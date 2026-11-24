export interface Category {
    id: number, 
    name: string
}

export type CategorySelectProps = {
    categories: Category[];
    value: number;
    onChange: (categoryId: number) => void;
    disabled?: boolean;
    id?: string;
}