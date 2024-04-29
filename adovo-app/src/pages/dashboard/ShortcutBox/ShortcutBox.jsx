import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';

import { Shortcut } from "./ShortcutBoxStyle";
import axios from '../../../services/axios';
import { BASE_SERVER_URL, PUBLISHER_BASE_URL, ADVERTISER_BASE_URL } from '../../../constants/constants';
import {notifyError} from "../../../services/notification";
import { hideLoader, showLoader } from '../../../redux/reducers/ui/loaderSlice';

const ShortcutBox  = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [activeSearchItem, setActiveSearchItem] = useState('campaign');
    const [activeLoginItem, setActiveLoginItem] = useState('publisher');

    const [searchInputValue, setSearchInputValue] = useState('');

    const handleSearchInputChange = (event) => {
        setSearchInputValue(event.target.value);
    };

    const handleSearchInputKeyPress = (event) => {
        let isnum = /^\d+$/.test(event.target.value);
        if (event.key === 'Enter' && isnum) {
            if(activeSearchItem === 'campaign') {
                navigate(`/campaign/detail/${event.target.value}`);
            } else if(activeSearchItem === 'publisher') {
                navigate(`/publisher/detail/${event.target.value}`);   
            }
        }
    };

    const [loginInputValue, setLoginInputValue] = useState('');

    const handleLoginInputChange = (event) => {
        setLoginInputValue(event.target.value);
    };

    const handleLoginInputKeyPress = async (event) => {
        const isnum = /^\d+$/.test(event.target.value);
        let url = "";
        if (event.key === 'Enter' && isnum) {
            const payload = {
                "kind": "traklead.Authentication",
                "id": event.target.value
            }
            if(activeLoginItem === 'publisher') {
                payload.userType = 'PUBLISHER';
                url = `${PUBLISHER_BASE_URL}`;   
            } else if(activeLoginItem === 'advertiser') {
                payload.userType = 'ADVERTISER'; 
                url = `${ADVERTISER_BASE_URL}`;       
            }
            
            try {
                dispatch(showLoader());
                const response = await axios.post(`${BASE_SERVER_URL}/auth/generate-token`, payload)
                dispatch(hideLoader());
                const fullUrl = `${url}?token=${response.data.token}`;
                window.open(`${url}?token=${response.data.token}`, "_blank", "noopener,noreferrer");
            } catch(error) {
                dispatch(hideLoader());
                notifyError(`Error while generating token ${activeLoginItem}`);
            }
        }
    };

    return (

        <Shortcut className="col-lg-4 pl-0">           
            <div className="card equalHeight-1 bg-shadow mb-14 affiliate-info">
                <div className="card-body p-0">
                    <h5 className="card-title my-2 px-3">Shortcut</h5>
                    
                    <div className="card-body">
    
                        <div className="row no-gutters align-items-center">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                                    Login as
                                </div> 
                            </div>                                
                        </div>             
        
                            <div className="row no-gutters align-items-center earning-info">
                                <div className="col inner">
        
                                    <div className="btn-group btn-group-toggle" data-toggle="buttons">
                                    <label className={activeLoginItem === 'publisher' ? 'btn btn-secondary active' : 'btn btn-secondary'} onClick={() => setActiveLoginItem('publisher')}>
                                        Publisher
                                    </label>
                                    <label className={activeLoginItem === 'advertiser' ? 'btn btn-secondary active' : 'btn btn-secondary'} onClick={() => setActiveLoginItem('advertiser')}>
                                        Advertiser
                                    </label>                                      
                                </div>
        
                                <div className="d-sm-inline-block form-inline navbar-search">
                                    <div className="input-group">
                                        <input type="text" name="UId" className="form-control border-0 small" placeholder="Enter ID" value={loginInputValue} onChange={handleLoginInputChange} onKeyDown={handleLoginInputKeyPress}/>
                                    </div>
                                </div>
                            </div>                                
                        </div>  
        
                        <div className="row no-gutters align-items-center">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                                    Search
                                </div> 
                            </div>                                
                        </div>                          
        
                        <div className="row no-gutters align-items-center earning-info">
                            <div id="searchOffAff" className="col inner">
                                <div className="btn-group btn-group-toggle" data-toggle="buttons">
                                    <label className={activeSearchItem === 'campaign' ? 'btn btn-secondary active' : 'btn btn-secondary'} onClick={() => setActiveSearchItem('campaign')}>
                                        Campaign
                                    </label>
                                    <label className={activeSearchItem === 'publisher' ? 'btn btn-secondary active' : 'btn btn-secondary'} onClick={() => setActiveSearchItem('publisher')}>
                                        Publisher
                                    </label>                             
                                </div>
        
                                <div className="d-sm-inline-block form-inline navbar-search" >
                                    <div className="input-group">
                                        <input type="text" name="SearchId" className="form-control border-0 small" placeholder="Enter ID"  value={searchInputValue} onChange={handleSearchInputChange} onKeyDown={handleSearchInputKeyPress}/>
                                    </div>
                                </div>
        
                            </div>                                
                        </div>  
        
                        <div className="row no-gutters align-items-center">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase mb-2">
                                    Action
                                </div> 
                            </div>                                
                        </div>                        
        
                        <div className="row no-gutters align-items-center mb-2">
                            <div className="d-flex">
                                <Link className="btn-link mr-2" to="/campaign/add">
                                    <i className="ti-plus font-size-10"></i>  Add Campaign
                                </Link>
                                <Link className="btn-link mr-2" to="/publisher/add/">
                                    <i className="ti-plus font-size-10"></i>  Add Publisher                          
                                </Link> 
                            </div>                          
                        </div>
        
                        <div className="row no-gutters align-items-center">
                            <div className="d-flex">
                                <Link className="btn-link" to="/advertiser/add/">
                                    <i className="ti-plus font-size-10"></i>  Add Advertiser
                                </Link>  
                            </div>                                  
                        </div>
        
                        <div className="row no-gutters align-items-center my-2">
                            <div className="col">
                                <div className="text-xs font-weight-bold text-primary text-uppercase report">
                                    Report
                                </div> 
                            </div>                                
                        </div>                        
        
                        <div className="row no-gutters align-items-center mb-2">
                            <div className="d-flex">
                                <Link className="btn-link mr-2" to="/report/campaign">
                                    Campaign 
                                    <i className="ti-arrow-right font-size-8"></i>
                                </Link>
                                <Link className="btn-link mr-2" to="/report/publisher">
                                    Publisher 
                                    <i className="ti-arrow-right font-size-8"></i>
                                </Link> 
                                <Link className="btn-link" to="/report/publisher">
                                    Goal 
                                    <i className="ti-arrow-right font-size-8"></i>
                                </Link>  
                            </div>                                
                        </div>
        
                    </div>
                    
                </div>
            </div>            
        </Shortcut>        
    );
}

export default ShortcutBox;