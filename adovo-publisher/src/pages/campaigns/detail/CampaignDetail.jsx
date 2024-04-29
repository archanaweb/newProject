import React, {useEffect, useState} from 'react'
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';

import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import BasicDetail from './partial/BasicDetail';
import TrackingLink from './partial/TrackingLink';
import RevenuePayout from './partial/RevenuePayout';
import ConversionLink from './partial/ConversionLink';

import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import {notifyError} from "../../../services/notification";
import {DetailWrapper} from "./CampaignDetailStyle";
import {showLoader, hideLoader} from '../../../redux/reducers/ui/loaderSlice';


function CampaignDetail() {

    const { id } = useParams();
    const [campaignDetail, setCampaignDetail] = useState({});
    const publisher = useSelector(state => state.publisher.detail);
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchCampaign() {
            if(id) {
                try {
                    dispatch(showLoader());
                    const response = await axios.get(`${BASE_SERVER_URL}/publisher-campaigns/${id}`)
                    setCampaignDetail({...response.data});
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching campaign details");
                }
            }
        }
        fetchCampaign();
    }, [id, publisher]);


    return (
        <PageLayout>
            <DetailWrapper className="row offerDetail">
                <div className="col-lg-6">
                    <BasicDetail campaignDetail={campaignDetail}/>
                </div>
                <div className="col-lg-6 pl-0">
                    {campaignDetail.canSeeTrackingDetail ? <TrackingLink campaignDetail={campaignDetail}/> : null}
                    <RevenuePayout campaignDetail={campaignDetail}/>   
                    {campaignDetail.canSeeTrackingDetail ? <ConversionLink campaignDetail={campaignDetail}/> : null}
                </div>
            </DetailWrapper>
        </PageLayout>
    ) 
}

export default CampaignDetail
