import React, {useEffect, useState} from 'react'
import { useParams } from "react-router-dom";
import { useDispatch } from 'react-redux';

import PageLayout from '../../../components/Layout/PageLayout/PageLayout';
import PersonalDetail from './partial/PersonalDetail';
import Setting from './partial/Setting';
import Postback from './partial/Postback';
import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import {notifyError} from "../../../services/notification";
import { DetailWrapper } from "./AdvertiserDetailStyle";
import {showLoader, hideLoader} from '../../../redux/reducers/ui/loaderSlice';

function AdvertiserDetail() {

    const { id } = useParams();
    const [advertiserDetail, setAdvertiserDetail] = useState({});
    const dispatch = useDispatch();

    useEffect(() => {
        async function fetchAdvertiser() {
            if(id) {
                dispatch(showLoader());
                try {
                    const response = await axios.get(`${BASE_SERVER_URL}/advertisers/${id}`)
                    setAdvertiserDetail({...response.data});
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching advertiser details");
                }
            }
        }
        fetchAdvertiser();
    }, [id]);

    return (
        <PageLayout>
            <DetailWrapper className="row">
                <div className="col-lg-5">
                    <PersonalDetail advertiserDetail={advertiserDetail}/>
                    <Setting />
                </div>
                <div className="col-lg-7 pl-0">
                    <Postback />                        
                </div>
            </DetailWrapper>
        </PageLayout>
    )
}

export default AdvertiserDetail
