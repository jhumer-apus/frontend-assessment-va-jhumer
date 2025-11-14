import type { Dispatch, SetStateAction } from "react"
import type { T_Filter } from "../types/pokemon"

interface Props {
    setFilter: Dispatch<SetStateAction<T_Filter>>
}

export default function SearchBar({ setFilter }:Props) {

    const handleChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilter(curr => ({
            ...curr,
            search: e.target.value
        }))
    }

    return (
        <div className='text-md'>
            <label htmlFor="search">Search: </label>
            <input 
                id="search"
                className='bg-slate-900 py-2 px-4 rounded-xl' 
                placeholder='Search Pokemon Name...'
                onChange={handleChangeSearch}
            />
        </div>
    )
}