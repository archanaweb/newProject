import React from 'react'
import { SearchFilter } from './SearchFilterStyle'

function SearchList() {
  return (
    <SearchFilter>
        <div className='searchfilterbox'>
            <div className='searchTitle'>
                <i className="fa-solid fa-arrow-left"></i>
                <span>Manager</span>
                <i className="fa-solid fa-xmark"></i>
            </div>
            <div className='searchInput'>
                <input type='text' placeholder='Search...'/>
                <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <div className='pe-1'>
            <div className='searchList pb-0'>
                <div className='listItem'>
                    <input type="checkbox" name="manager" value="Bike" />
                    <p className='mb-0'>Archana Thakur</p>
                </div>
                <div className='listItem'>
                    <input type="checkbox" name="manager" value="Bike" />
                    <p className='mb-0'>Archana Thakur</p>
                </div>
                <div className='listItem'>
                    <input type="checkbox" name="manager" value="Bike" />
                    <p className='mb-0'>Archana Thakur</p>
                </div>
                <div className='listItem'>
                    <input type="checkbox" name="manager" value="Bike" />
                    <p className='mb-0'>Archana Thakur</p>
                </div>
                <div className='listItem'>
                    <input type="checkbox" name="manager" value="Bike" />
                    <p className='mb-0'>Archana Thakur</p>
                </div>
                <div className='listItem'>
                    <input type="checkbox" name="manager" value="Bike" />
                    <p className='mb-0'>Archana Thakur</p>
                </div>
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