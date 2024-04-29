import React, {useEffect, useState} from 'react'
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useDispatch } from 'react-redux';

import PageLayout from "../../../../../components/Layout/PageLayout/PageLayout";
import {notifyError} from "../../../../../services/notification";
import {showLoader, hideLoader} from '../../../../../redux/reducers/ui/loaderSlice';

import axios from '../../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../../constants/constants';

import {ListWrapper} from "../../ConfigListStyle";

function GoalList() {

    const { campaignId } = useParams();
    const [revenuePayouts, setRevenuePayouts] = useState([]);
    const [count, setCount] = useState(0);
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchRevenuePayouts() {
            if(campaignId) {
                try {
                    dispatch(showLoader());
                    const response = await axios.get(`${BASE_SERVER_URL}/revenue-and-payouts/campaign/${campaignId}`);
                    setRevenuePayouts(response.data.items);
                    setCount(response.data.count);
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching RevenuePayouts details");
                }
            }
        }
        fetchRevenuePayouts();
    }, [campaignId, dispatch]);


    return (
        <PageLayout>
            <ListWrapper className="row">
                <div className="col-lg-2">
                    <div className="backto">
                        <Link to={`/campaign/detail/${campaignId}`} className="">
                            <span><i className="las la-long-arrow-alt-left"></i></span>
                        </Link>
                    </div>
                    <ul className="configNav">
                        <li>
                            <Link to={`/campaigns/${campaignId}/goallist`} className="active">
                                <span>Goal</span>
                            </Link>                            
                        </li>
                    
                    </ul>
                </div>
                <div className="col-lg-10">
                    <div className="card shadow"> 

                        <div className="card-header"> 
                        
                            <div className="topNav">
                                <span className="heading">Goal</span>
                                <span className="float-right">
                                    <Link to={`/campaigns/${campaignId}/goallist/add`} className="m-l-10 btn-link">
                                        <span><i className="las la-plus"></i> Add Goal</span>
                                    </Link>
                                </span>
                            </div>

                            <div className="topFilter">
                                <span className="totalResult"> {count}  results</span>
                            </div>

                        </div>

                        <div className="card-body p-0"> 
                            <div className="table-responsive fancyScroll">
                                <table className="table m-0">
                                    <thead>
                                        <tr>
                                        <th>Value</th>
                                        <th>Type</th>
                                        <th>Currency</th>
                                        <th>Revenue</th>
                                        <th>Payout</th>
                                        <th></th>                     
                                        </tr>
                                    </thead>
                                    <tbody>                               
                                        {revenuePayouts ? 
                                            revenuePayouts.map((revenueAndPayout, index) =>
                                        <tr key={index}>
                                            <td className='colorPrimary'>    
                                                {revenueAndPayout.goalTitle}                                     
                                            </td>
                                            <td>                                 
                                                <span className="tag">{revenueAndPayout.paymentType}</span>
                                            </td>  
                                            <td>
                                            {revenueAndPayout.paymentCurrency}
                                            </td>
                                            <td>
                                            {revenueAndPayout.revenue}
                                            </td>
                                            <td>
                                            {revenueAndPayout.payout}
                                            </td>                                       
                                            <td className='text-right'> 
                                                <Link to={`/campaigns/${campaignId}/goallist/edit/${revenueAndPayout.id}`} className="m-l-10 btn-link">
                                                    <span><i className="las la-edit"></i> Edit</span>
                                                </Link>
                                            </td>                                     
                                        </tr> ) : null}                            
                                    
                                    </tbody>
                                </table>
                            </div>                                     
                        </div>  

                    </div>                
                </div>
            </ListWrapper>
        </PageLayout>
    ) 
}

export default GoalList
