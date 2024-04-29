import React, {useMemo, useCallback,useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

import Table from "../../../../components/Table/Table";
import {columnConfig} from '../../campaignConfig';
import { 
    fetchCampaigns,
    setSelectedCampaignIds,
    setStatusFilterValue,
    setCountryFilterValue,
    setAdvertiserFilterValue,
    setVisibilityFilterValue,
} from "../../../../redux/reducers/campaign/campaignSlice";


const CampaignTable  = () => {

    const columns = useMemo(() => columnConfig, []);
    const data = useSelector(state => state.campaign.campaigns);
    const loading = useSelector(state => state.campaign.loading);
    const pageCount = useSelector(state => state.campaign.pageCount);
    const totalCount = useSelector(state => state.campaign.totalCount);
    const statusFilterValue = useSelector(state => state.campaign.statusFilterValue);
    const countryFilterValue = useSelector(state => state.campaign.countryFilterValue);
    const advertiserFilterValue = useSelector(state => state.campaign.advertiserFilterValue);
    const visibilityFilterValue = useSelector(state => state.campaign.visibilityFilterValue);
    const refreshTable = useSelector(state => state.campaign.refreshTable);
    const { status } = useParams();
    const dispatch = useDispatch();

    useEffect(() => {
        if(status) {
            dispatch(setStatusFilterValue({status}));
        } else {
            dispatch(setStatusFilterValue({status: ''}));   
        }
        dispatch(setCountryFilterValue({country: ''}));
        dispatch(setAdvertiserFilterValue({advertiser: ''}));
        dispatch(setVisibilityFilterValue({visibilty: ''}));
    }, [dispatch, status]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchCampaigns({
            pageSize, pageIndex,
            statusFilterValue, countryFilterValue,
            advertiserFilterValue, visibilityFilterValue
        }));
    }, [dispatch, refreshTable,
        statusFilterValue, countryFilterValue,
        advertiserFilterValue, visibilityFilterValue]);

    const getSetSelectedCampaignIds = useCallback(({ selectedIds }) => {
        dispatch(setSelectedCampaignIds({selectedCampaignIds : selectedIds}));
    }, [dispatch])


    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSetSelectedCampaignIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={['id']}
            />
        </>
    );
}

export default CampaignTable;