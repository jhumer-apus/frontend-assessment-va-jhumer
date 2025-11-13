import { useQuery } from "@tanstack/react-query";
import type { T_Ability } from "../types/ability";
import api from "../utils/api";

export const useAbility = () => {
    return useQuery<T_Ability[], Error>({
        queryKey: ["abilities"], 
        staleTime: 1000 * 60 * 5,       
        retry: 1,                        
        queryFn: async () => {
            const { data } = await api.get("/abilities");
            return data;
        },
    });
};
