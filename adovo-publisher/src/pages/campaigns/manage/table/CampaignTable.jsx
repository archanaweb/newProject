import React, {useMemo, useCallback,useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

import Table from "../../../../components/Table/Table";
import {columnConfig} from '../../campaignConfig';
import { 
    fetchCampaigns,
    setCountryFilterValue,   
    setVisibilityFilterValue,
} from "../../../../redux/reducers/campaign/campaignSlice";


const CampaignTable  = ({type}) => {

    const columns = useMemo(() => columnConfig, []);
    const publisher = useSelector(state => state.publisher.detail);
    const data = useSelector(state => state.campaign.campaigns);
    const loading = useSelector(state => state.campaign.loading);
    const pageCount = useSelector(state => state.campaign.pageCount);
    const totalCount = useSelector(state => state.campaign.totalCount);   
    const countryFilterValue = useSelector(state => state.campaign.countryFilterValue);  
    const visibilityFilterValue = useSelector(state => state.campaign.visibilityFilterValue);
    const refreshTable = useSelector(state => state.campaign.refreshTable);
    const { status } = useParams();
    const dispatch = useDispatch();

    useEffect(() => {       
        dispatch(setCountryFilterValue({country: ''}));       
        dispatch(setVisibilityFilterValue({visibilty: ''}));
    }, [dispatch, status]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        if(publisher.id) {
            dispatch(fetchCampaigns({
                type, pageSize, pageIndex,
                countryFilterValue,
                visibilityFilterValue
            }));
        }
    }, [dispatch, publisher, type, refreshTable, countryFilterValue, visibilityFilterValue]);

    const getSetSelectedCampaignIds = useCallback(({ selectedIds }) => {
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
                hideColumnSelection={true}
            />
        </>
    );
}

export default CampaignTable;