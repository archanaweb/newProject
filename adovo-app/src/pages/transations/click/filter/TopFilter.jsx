import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    setStatusFilterValue,
    setCampaignFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
} from "../../../../redux/reducers/click/clickSlice";

const TopFilter  = () => {

    const statusFilterValue = useSelector(state => state.click.statusFilterValue);   
    const campaignFilterValue = useSelector(state => state.click.campaignFilterValue);   
    const publisherFilterValue = useSelector(state => state.click.publisherFilterValue);   
    const advertiserFilterValue = useSelector(state => state.click.advertiserFilterValue);   
    const dispatch = useDispatch();
    const users = useSelector(state => state.userDetail.dropdownUsers);
    const campaigns = useSelector(state => state.campaign.dropdownCampaigns);
    const publishers = useSelector(state => state.publisher.dropdownPublishers);
    const advertisers = useSelector(state => state.advertiser.dropdownAdvertisers);

    return (      
                       
        <div className="topFilter pt-3">

            <div className="row align-items-center m-0">
                <div className="col-lg-9 col-sm-12">
                                        
                    <div className="row align-items-center">
                                
                        <select name="clickStatus" value={statusFilterValue} onChange={(e) => dispatch(setStatusFilterValue({status: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Status</option>
                            <option value="Approved">Approved</option>
                            <option value="Pending">Pending</option>
                            <option value="Declined">Declined</option>
                            <option value="Hold">Hold</option>
                        </select>
                        
                        <select name="campaignSelect" value={campaignFilterValue} onChange={(e) => dispatch(setCampaignFilterValue({campaign: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Campaigns</option>
                            {campaigns? campaigns.map(campaign => <option key={campaign.value} value={campaign.value}>{campaign.label}</option>): null}
                        </select>                  
                    
                        {/* <select name="goalSelect" className="form-control selectConrol">
                            <option value="">All Goal</option>
                        </select>  */}

                        <select name="publisherSelect" value={publisherFilterValue} onChange={(e) => dispatch(setPublisherFilterValue({publisher: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Publisher</option>
                            {publishers? publishers.map(publisher => <option key={publisher.value} value={publisher.value}>{publisher.label}</option>): null}
                        </select> 

                        <select name="advertiserSelect" value={advertiserFilterValue} onChange={(e) => dispatch(setAdvertiserFilterValue({advertiser: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Advertiser</option>
                            {advertisers? advertisers.map(advertiser => <option key={advertiser.value} value={advertiser.value}>{advertiser.label}</option>): null}
                        </select>
                                    
                    </div>                      
                    
                </div>

                {/* <div className="col-lg-3 col-sm-12 text-right p-0">
                    <SearchFrom />
                </div> */}

            </div> 
        </div>                        
                        
       
    );
}

export default TopFilter;