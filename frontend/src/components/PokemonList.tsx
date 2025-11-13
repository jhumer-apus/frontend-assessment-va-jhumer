import { useMemo } from "react";
import { useElement } from "../hooks/useElement"
import type { T_Pokemon } from "../types/pokemon"
import { useAbility } from "../hooks/useAbility";
import PokemonCard from "./PokemonCard";

interface Props {
    pokemonList: T_Pokemon[]
}
export default function PokemonList({ pokemonList }: Props) {

    const { data:elementList } = useElement();
    const { data:abilityList } = useAbility();

    // Added element and ability data to pokemon data. Applying memo to memoize data without reprocessing. This approach assumes that the pokemon data does not included element adn ability data in the backend so we adjusted on the frontend.
    const newPokemonList = useMemo(() => 
        pokemonList.map(pokemon => {
            const element = elementList?.find(el => el.id === pokemon.element_id)
            const abilities = abilityList?.filter(ab => ab.pokemon_id === pokemon.id) ?? []
            const { id, name, image_url, hp, created_at, updated_at } = pokemon
            return {
                id,
                name,
                image_url,
                hp,
                element,
                abilities,
                created_at,
                updated_at
            }
        })
    , [pokemonList, elementList, abilityList])


    return (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
            {newPokemonList.map((pokemon,index) => 
                (
                    <PokemonCard 
                        key={index}
                        pokemon={pokemon}
                    />
                )
            )}
        </div>
    )
}