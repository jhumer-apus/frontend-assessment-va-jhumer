import { Fragment, type Dispatch, type SetStateAction } from "react";
import { useElement } from "../hooks/useElement";
import type { T_Filter } from "../types/pokemon";

interface Props {
    setFilter: Dispatch<SetStateAction<T_Filter>>
}

export default function SelectType({ setFilter }: Props) {

    const { data:elementList = [], isLoading } = useElement();

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const typeId = Number(e.target.value)
        setFilter(curr => (
            {
                ...curr,
                type: typeId == 0 ? null : typeId,
            }
        ));
    };

    return (
        <div className='text-md'>
            <label htmlFor="type">Poke Type: </label>
            <select
                id="type"
                className=' px-2 py-1 rounded-lg bg-slate-900'
                onChange={handleChange}
            >
                {isLoading ? 
                    (
                        <option disabled>Loading types...</option>
                    ) : 
                    (
                        <Fragment>
                            <option value={0}>All</option>
                            {
                                elementList.map((element) => (
                                    <option key={element.id} value={element.id}>
                                        {element.name}
                                    </option>
                                ))
                            }
                        </Fragment>
                    )
                }
            </select>
        </div>
    )
}