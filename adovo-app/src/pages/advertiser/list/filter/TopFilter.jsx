import React from "react";
import { useSelector, useDispatch } from "react-redux";

import countries from "../../../../services/country";
import {
    setStatusFilterValue,
    setCountryFilterValue,
    setManagerFilterValue
} from "../../../../redux/reducers/advertiser/advertiserSlice";


const TopFilter  = () => {

    const statusFilterValue = useSelector(state => state.advertiser.statusFilterValue);
    const countryFilterValue = useSelector(state => state.advertiser.countryFilterValue);
    const managerFilterValue = useSelector(state => state.advertiser.managerFilterValue);
    const dispatch = useDispatch();
    const users = useSelector(state => state.userDetail.dropdownUsers);

    return (      
                       
        <div className="topFilter pt-3">

            <div className="row align-items-center m-0">
                <div className="col-lg-9 col-sm-12">
                                        
                <div className="row align-items-center">
                
                    <select name="pub_status" value={statusFilterValue} onChange={(e) => dispatch(setStatusFilterValue({status: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Status</option>
                            <option value="ACTIVE">Active</option>
                            <option value="INACTIVE">Inactive</option>
                            <option value="PENDING">Pending</option>
                    </select>
                    
                    <select name="pub_status" value={managerFilterValue} onChange={(e) => dispatch(setManagerFilterValue({manager: e.target.value}))} className="form-control selectConrol">
                        <option value="">All Manager</option>
                        {users? users.map(item => <option key={item.value} value={item.value}>{item.label}</option>): null}
                    </select>                  
                
                    <select name="pub_status" value={countryFilterValue} onChange={(e) => dispatch(setCountryFilterValue({country: e.target.value}))} className="form-control selectConrol">
                        <option value="">All Country</option>
                        {countries.map(country => <option key={country.key} value={country.key}>{country.label}</option>)}
                    </select>               
                                
                </div>                      
                    
                </div>

                {/* <div className="col-lg-3 col-sm-12 text-right p-0">
                    <form method="get" className="ClickForm" action="#">
                        <input type="search" name="OfferStr" placeholder="Search Company Email or Id" />
                        <button type="submit"><i className="las la-search"></i></button>
                    </form>
                </div> */}

            </div>              

        </div>                        
                        
       
    );
}

export default TopFilter;