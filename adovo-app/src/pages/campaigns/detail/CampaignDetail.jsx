import React, {useEffect, useState} from 'react'
import { useParams } from "react-router-dom";
import { useDispatch } from 'react-redux';

import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import BasicDetail from './partial/BasicDetail';
import TrackingLink from './partial/TrackingLink';
import RevenuePayout from './partial/RevenuePayout';
import ConversionLink from './partial/ConversionLink';
import LandingPage from './partial/LandingPage';

import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import {notifyError} from "../../../services/notification";
import {DetailWrapper} from "./CampaignDetailStyle";
import {showLoader, hideLoader} from '../../../redux/reducers/ui/loaderSlice';


function CampaignDetail() {

    const { id } = useParams();
    const [campaignDetail, setCampaignDetail] = useState({});
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchCampaign() {
            if(id) {
                try {
                    dispatch(showLoader());
                    const response = await axios.get(`${BASE_SERVER_URL}/campaigns/${id}`)
                    setCampaignDetail({...response.data});
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching campaign details");
                }
            }
        }
        fetchCampaign();
    }, [id]);


    return (
        <PageLayout>
            <DetailWrapper className="row offerDetail">
                <div className="col-lg-6">
                    <BasicDetail campaignDetail={campaignDetail}/>
                   
                </div>
                <div className="col-lg-6 pl-0">
                    <TrackingLink campaignDetail={campaignDetail}/>
                    <RevenuePayout campaignDetail={campaignDetail}/>  
                    <LandingPage campaignDetail={campaignDetail}/>                      
                    <ConversionLink campaignDetail={campaignDetail}/>
                </div>
            </DetailWrapper>
        </PageLayout>
    ) 
}

export default CampaignDetail
