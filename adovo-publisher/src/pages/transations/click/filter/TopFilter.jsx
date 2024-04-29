import React from "react";
import { useSelector, useDispatch } from "react-redux";
import SearchFrom from "./SearchFrom";

import {    
    setCampaignFilterValue,
} from "../../../../redux/reducers/click/clickSlice";

const TopFilter  = () => {    
    const campaignFilterValue = useSelector(state => state.click.campaignFilterValue);       
    const dispatch = useDispatch();
    const users = useSelector(state => state.userDetail.dropdownUsers);
    const campaigns = useSelector(state => state.campaign.dropdownCampaigns);
    return (      
                       
        <div className="topFilter py-3 bdrb">
            <div className="row align-items-center m-0">
                <div className="col-lg-9 col-sm-12">                                        
                    <div className="row align-items-center">                               
                                                
                        <select name="campaignSelect" value={campaignFilterValue} onChange={(e) => dispatch(setCampaignFilterValue({campaign: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Campaigns</option>
                            {campaigns? campaigns.map(campaign => <option key={campaign.value} value={campaign.value}>{campaign.label}</option>): null}
                        </select>                  
                    
                        <select name="goalSelect" className="form-control selectConrol">
                            <option value="">All Goal</option>
                        </select> 
                                                           
                    </div>  
                </div>

                <div className="col-lg-3 col-sm-12 text-right p-0">
                    <SearchFrom />
                </div>

            </div> 
        </div>                          
       
    );
}

export default TopFilter;