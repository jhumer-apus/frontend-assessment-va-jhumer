export interface T_Pokemon {
    id: number;
    name: string;
    image_url: string;
    hp: number;
    element_id: number;
    created_at: string | Date 
    updated_at: string | Date
}

export interface T_Filter {
    search: string;
    type: number | null;
}