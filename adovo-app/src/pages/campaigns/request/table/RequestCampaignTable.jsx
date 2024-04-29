import React, {useMemo, useCallback,useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import {columnConfig} from '../requestCampaignConfig';
import { 
    fetchCampaignRequests,
    setStatusFilterValue,
    setPublisherFilterValue,
} from "../../../../redux/reducers/campaign/campaignRequestSlice";


const RequestCampaignTable  = () => {

    const columns = useMemo(() => columnConfig, []);
    const data = useSelector(state => state.campaignRequest.campaignRequests);
    const loading = useSelector(state => state.campaignRequest.loading);
    const pageCount = useSelector(state => state.campaignRequest.pageCount);
    const totalCount = useSelector(state => state.campaignRequest.totalCount);
    const statusFilterValue = useSelector(state => state.campaignRequest.statusFilterValue);
    const publisherFilterValue = useSelector(state => state.campaignRequest.publisherFilterValue);
    const refreshTable = useSelector(state => state.campaignRequest.refreshTable);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setStatusFilterValue({status: ''}));
        dispatch(setPublisherFilterValue({publisher: ''}));
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchCampaignRequests({
            pageSize, pageIndex, statusFilterValue, publisherFilterValue,
        }));
    }, [dispatch, refreshTable, statusFilterValue, publisherFilterValue]);
    
    const getSetSelectedCampaignRequestIds = useCallback(({ selectedIds }) => {
    }, [dispatch])


    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSetSelectedCampaignRequestIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={['id', 'campaignId', 'publisherId']}
                hideColumnSelection={true}
            />
        </>
    );
}

export default RequestCampaignTable;