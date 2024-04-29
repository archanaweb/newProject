import React from "react";
import { useSelector, useDispatch } from "react-redux";

import { 
    setStatusFilterValue,
    setPublisherFilterValue,
} from "../../../../redux/reducers/campaign/campaignRequestSlice";


const TopFilter  = () => {

    const publishers = useSelector(state => state.publisher.dropdownPublishers);
    const statusFilterValue = useSelector(state => state.campaignRequest.statusFilterValue);
    const publisherFilterValue = useSelector(state => state.campaignRequest.publisherFilterValue);
    const dispatch = useDispatch();

    return (      
                       
        <div className="topFilter pt-3">
            <div className="row align-items-center m-0">
                <div className="col-lg-9 col-sm-12">
                    <div className="row align-items-center">
                        <select name="pub_status" value={statusFilterValue} onChange={(e) => dispatch(setStatusFilterValue({status: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Status</option>
                            <option value="REQUESTED">Requested</option>
                            <option value="APPROVED">Approved</option>
                            <option value="DECLINED">Declined</option>
                        </select>

                        <select name="publisherSelect" value={publisherFilterValue} onChange={(e) => dispatch(setPublisherFilterValue({publisher: e.target.value}))} className="form-control selectConrol">
                            <option value="">All Publisher</option>
                            {publishers? publishers.map(publisher => <option key={publisher.value} value={publisher.value}>{publisher.label}</option>): null}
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