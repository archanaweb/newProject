import React, {useEffect, useState} from 'react'
import { Link } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { useParams } from "react-router-dom";

import PageLayout from "../../../../../components/Layout/PageLayout/PageLayout";
import {notifyError} from "../../../../../services/notification";
import {showLoader, hideLoader} from '../../../../../redux/reducers/ui/loaderSlice';
import axios from '../../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../../constants/constants';

import {ListWrapper} from "../../ConfigListStyle";

function LandingPageList() {

    const { campaignId } = useParams();
    const [landingPages, setLandingPages] = useState([]);
    const [count, setCount] = useState(0);
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchLandingPages() {
            if(campaignId) {
                try {
                    dispatch(showLoader());
                    const response = await axios.get(`${BASE_SERVER_URL}/${campaignId}/landingPages`)
                    setLandingPages(response.data.items);
                    setCount(response.data.count);
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching landing pages details");
                }
            }
        }
        fetchLandingPages();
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
                            <Link to={`/campaigns/${campaignId}/landingpage`} className="active">
                                <span>Landing Page</span>
                            </Link>                            
                        </li>
                    
                    </ul>
                </div>
                <div className="col-lg-10">
                    <div className="card shadow"> 

                        <div className="card-header"> 
                        
                            <div className="topNav">
                                <span className="heading">Landing Pages</span>
                                <span className="float-right">
                                    <Link to={`/campaigns/${campaignId}/landingpage/add`} className="m-l-10 btn-link">
                                        <span><i className="las la-plus"></i> Add Landing Page</span>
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
                                        <th style={{width: "20%"}}>Title</th>
                                        <th>Status</th>
                                        <th style={{width: "35%"}}>URL</th>
                                        <th></th>                     
                                        </tr>
                                    </thead>
                                    <tbody>                               
                                        { landingPages ? 
                                                landingPages.map((landingPage, index) =>
                                            <tr key={index}>
                                                <td className='colorPrimary'>    
                                                    {landingPage.title}                                    
                                                </td>
                                                <td>                                 
                                                    <span className="tag">{landingPage.status}</span>
                                                </td>  
                                                <td>
                                                    <a href={landingPage.url} target="_blank" rel="noreferrer">
                                                    {landingPage.url}
                                                    </a>
                                                </td>                                       
                                                <td className='text-right'> 
                                                    <Link to={`/campaigns/${campaignId}/landingpage/edit/${landingPage.id}`} className="m-l-10 btn-link">
                                                        <span><i className="las la-edit"></i> Edit</span>
                                                    </Link>
                                                </td>                                     
                                            </tr> 
                                        ) : null}                             
                                    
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

export default LandingPageList
