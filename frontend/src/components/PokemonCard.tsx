import type { T_Ability } from "../types/ability";
import type { T_Element } from "../types/element";

interface Props {
    pokemon: Pokemon
}

interface Pokemon {
    id: number;
    name: string;
    image_url: string;
    hp: number;
    element?: T_Element;
    abilities: T_Ability[];
    created_at: string | Date 
    updated_at: string | Date
}
export default function PokemonCard({ pokemon }:Props) {

    return (
        <div  
            style={{ backgroundColor: pokemon?.element?.color }}
            className="p-4 w-60 h-94 rounded-xl ring-10 ring-white/60 overflow-hidden"
        >
            {/* header */}
            <div className="flex justify-between font-semibold">
                <h1>{pokemon.name}</h1>
                <div>
                    <span className="text-xs">HP</span>
                    {pokemon.hp}
                </div>
            </div>

            {/* image */}
            <div className="bg-white/30 rounded-xl mt-2">
                <img src={pokemon.image_url} className="size-32 object-contain m-auto"/>
            </div>

            {/* abilities */}
            <div id="abilities-container" className="mt-4 flex flex-col gap-4 text-sm">
                {
                    pokemon.abilities.map((ability,index) => (
                        <div 
                            key={index}
                            id="ability-wrapper"
                        >
                            <div className="flex justify-between font-semibold">
                                <p>{ability?.name}</p>
                                <p>{ability?.power}</p>
                            </div>
                            
                            <p id="ability-description" className="text-xs">{ability.description}</p>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}