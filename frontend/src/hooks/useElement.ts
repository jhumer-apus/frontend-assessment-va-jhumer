import { useQuery } from "@tanstack/react-query";
import type { T_Element } from "../types/element";
import api from "../utils/api";

export const useElement = () => {
    return useQuery<T_Element[], Error>({
        queryKey: ["elements"],
        staleTime: 1000 * 60 * 5, 
        retry: 1, 
        queryFn: async () => {
        const { data } = await api.get("/elements");
            return data;
        },                 
    });
};
