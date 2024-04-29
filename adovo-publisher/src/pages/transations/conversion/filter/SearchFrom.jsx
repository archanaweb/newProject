import React, {useState} from 'react';
import { useSelector, useDispatch } from "react-redux";

import { setClickIdSearchValue } from '../../../../redux/reducers/click/clickSlice';

const SearchFrom = () => {
    const clickIdSearchValue = useSelector(state => state.click.clickIdSearchValue);
    const [clickId, setClickId] = useState(clickIdSearchValue);
    const dispatch = useDispatch();
    const search = () => {
        dispatch(setClickIdSearchValue({clickId}));
    }
    return (
        <>
            <input type="search" name="OfferStr" placeholder="Search click Id" value={clickId} onChange={(e) => setClickId(e.target.value)}/>
            <button type="button" onClick={search}><i className="las la-search"></i></button>
        </>
    )
}

export default SearchFrom
