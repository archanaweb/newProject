import React, {useEffect, useState} from 'react'
import { useParams } from "react-router-dom";
import { useDispatch } from 'react-redux';

import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import PersonalDetail from './partial/PersonalDetail';
import TrackingLink from './partial/TrackingLink';
import BillingPreferences from './partial/BillingPreferences';
import Postback from './partial/Postback';
import Setting from './partial/Setting';
import Stats from './partial/Stats';
import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import {notifyError} from "../../../services/notification";
import {DetailWrapper} from "./PublisherDetailStyle";
import { hideLoader, showLoader } from '../../../redux/reducers/ui/loaderSlice';

function PublisherDetail() {

    const { id } = useParams();
    const [publisherDetail, setPublisherDetail] = useState({});
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchPublisher() {
            if(id) {
                dispatch(showLoader());
                try {
                    const response = await axios.get(`${BASE_SERVER_URL}/publishers/${id}`)
                    setPublisherDetail({...response.data});
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching publisher details");
                }
            }
        }
        fetchPublisher();
    }, [id]);

    return (
        <PageLayout>
            <DetailWrapper className="row offerDetail">
                <div className="col-lg-5">
                    <PersonalDetail publisherDetail={publisherDetail}/>
                    <BillingPreferences publisherDetail={publisherDetail}/>
                    <Setting />
                </div>
                <div className="col-lg-7">
                    <TrackingLink publisherDetail={publisherDetail}/>
                    <Stats />
                    <Postback />                        
                </div>
            </DetailWrapper>
        </PageLayout>
    );
}

export default PublisherDetail
