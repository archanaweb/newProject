import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {  
    setCampaignFilterValue,   
    setPublisherFilterValue,   
    setAdvertiserFilterValue,
} from "../../../../redux/reducers/publisher-postback-log/publisher-postback-log-slice";

const TopFilter  = () => {
     
    const campaignFilterValue = useSelector(state => state.publisherPostbackLog.campaignFilterValue);   
    const publisherFilterValue = useSelector(state => state.publisherPostbackLog.publisherFilterValue);   
    const advertiserFilterValue = useSelector(state => state.publisherPostbackLog.advertiserFilterValue);   
    const dispatch = useDispatch();
    const campaigns = useSelector(state => state.campaign.dropdownCampaigns);    
    const advertisers = useSelector(state => state.advertiser.dropdownAdvertisers);
    const publishers = useSelector(state => state.publisher.dropdownPublishers);

    return (      
                       
        <div className="topFilter pt-3 pb-4">

            <div className="row align-items-center m-0">
                <div className="col-lg-9 col-sm-12">
                                        
                    <div className="row align-items-center">
                        
                        <select name="campaignSelect" value={campaignFilterValue} onChange={(e) => dispatch(setCampaignFilterValue({campaign: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Campaigns</option>
                            {campaigns? campaigns.map(campaign => <option key={campaign.value} value={campaign.value}>{campaign.label}</option>): null}
                        </select>                  
                    
                        <select name="publisherSelect" value={publisherFilterValue} onChange={(e) => dispatch(setPublisherFilterValue({publisher: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Publisher</option>
                            {publishers? publishers.map(publisher => <option key={publisher.value} value={publisher.value}>{publisher.label}</option>): null}
                        </select> 

                        <select name="campaignSelect" value={advertiserFilterValue} onChange={(e) => dispatch(setAdvertiserFilterValue({advertiser: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Advertiser</option>
                            {advertisers? advertisers.map(advertiser => <option key={advertiser.value} value={advertiser.value}>{advertiser.label}</option>): null}
                        </select>
                                    
                    </div>                      
                    
                </div>
               
            </div>              

        </div>                        
                        
       
    );
}

export default TopFilter;