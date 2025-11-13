import './index.css';

import { useMemo, useState } from 'react';
import PokemonList from './components/PokemonList';
import { usePokemon } from './hooks/usePokemon';
import SearchBar from './components/SearchBar';
import SelectType from './components/SelectType';
import type { T_Filter } from './types/pokemon';


function App() {

  const { data:pokemonList = [], isLoading:loadingPokemons } = usePokemon();

  const [filter, setFilter] = useState<T_Filter>({
    search:"",
    type: null
  })

  const filterPokemons = useMemo(() => {
    return pokemonList?.filter((pokemon) => {
      const matchesName = pokemon.name
        .toLowerCase()
        .includes(filter.search.toLowerCase());

      const matchesType = filter.type === null || pokemon.element_id === filter.type;

      return matchesName && matchesType;
    }) ?? [];
  }, [pokemonList, filter.search, filter.type]);

  return (
    <div className='p-8'>
      <div id="filter-container" className='my-10 text-white text-xl'>
        <div id="filter-wrapper" className='m-auto w-fit flex flex-col gap-2'>
          <SearchBar setFilter={setFilter} />
          <SelectType setFilter={setFilter} />
        </div>
      </div>

      {loadingPokemons
        ? (
            <div className='text-3xl text-white text-center'>
              Loading Pokemons...
            </div>
          ) 
        : (
            <PokemonList 
              pokemonList={filterPokemons}
            />
          )}
    </div>
  );
}

export default App;
