import React from "react";
import { useSelector, useDispatch } from "react-redux";

import countries from "../../../../services/country";

import { 
    setCountryFilterValue,   
    setVisibilityFilterValue,
} from "../../../../redux/reducers/campaign/campaignSlice";


const TopFilter  = () => {
    const countryFilterValue = useSelector(state => state.campaign.countryFilterValue);
    const visibilityFilterValue = useSelector(state => state.campaign.visibilityFilterValue);
    const dispatch = useDispatch();

    return (      
                       
        <div className="topFilter pt-3">
            <div className="row align-items-center m-0">
                <div className="col-lg-9 col-sm-12">
                    <div className="row align-items-center">
                                                                                              
                        <select name="pub_status" value={countryFilterValue} onChange={(e) => dispatch(setCountryFilterValue({country: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Country</option>
                            {countries.map(country => <option key={country.key} value={country.key}>{country.label}</option>)}
                        </select>

                        <select name="pub_status" value={visibilityFilterValue} onChange={(e) => dispatch(setVisibilityFilterValue({visibilty: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Visibility</option>
                            <option value="PUBLIC">Public</option>
                            <option value="REQUIRED_APPROVAL">Required Approval</option>
                            <option value="PRIVATE">Private</option>
                        </select>
                    </div>                      
                    
                </div>

                {/* <div className="col-lg-3 col-sm-12 text-right p-0">
                    <form method="get" className="ClickForm" action="#">
                        <input type="search" name="OfferStr" placeholder="Search Company Email or Id" value="" />
                        <button type="submit"><i className="las la-search"></i></button>
                    </form>
                </div> */}
            </div>              

        </div>                        
                        
       
    );
}

export default TopFilter;