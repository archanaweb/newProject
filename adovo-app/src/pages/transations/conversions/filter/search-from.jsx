import React from 'react'

const SearchFrom = () => {
    return (
        <form method="get" className="ClickForm" action="#">
            <input type="search" name="OfferStr" placeholder="Search Company Email or Id" value=""/>
            <button type="submit"><i className="las la-search"></i></button>
        </form>
    )
}

export default SearchFrom
