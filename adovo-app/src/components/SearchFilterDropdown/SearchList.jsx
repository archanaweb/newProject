import React, { useEffect, useState } from 'react'
import { SearchFilter } from './SearchFilterStyle'

function SearchList({title, options, dynamicValue}) {
    const [filterData, setFilterData] = useState([]);
    const handleClick = (e)=>{
        setFilterData([...filterData, e.target.value])
    }
    useEffect(()=> {
        console.log('filterValue', filterData)
    },[filterData])
  return (
    <SearchFilter>
        <div className='searchfilterbox'>
            <div className='searchTitle'>
                <i className="fa-solid fa-arrow-left"></i>
                <span>{title}</span>
                <i className="fa-solid fa-xmark"></i>
            </div>
           {dynamicValue && <div className='searchInput'>
                <input type='text' placeholder='Search...'/>
                <i className="fa-solid fa-magnifying-glass"></i>
            </div>}
            <div className='pe-1'>
            <div className='searchList pb-0'>
                {options.map((item)=>  
                <div className='listItem'>
                    <input type="checkbox" name="filterData" value={item.value}  onClick={handleClick}/>
                    <label htmlFor='filterData'><p className='mb-0'>{item.value}</p></label>
                </div>
                )}
            </div>
            </div>
            <div className='searchFilterBtns py-2'>
                <div className='d-flex justify-content-center gap-2'>
                    <button className='filter-btn apply-btn'>Apply</button>
                    <button className='filter-btn'>Clear</button>
                </div>
            </div>
        </div>
    </SearchFilter>
  )
}

export default SearchList