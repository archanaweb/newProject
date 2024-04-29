import React, {useEffect, useMemo, useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { columnConfig } from '../advertiser-sent-logs-config';

import {
    fetchAdvertiserSentLogs,
    setCampaignFilterValue,   
    setAdvertiserFilterValue,
    setPublisherFilterValue
    
} from "../../../../redux/reducers/advertiser-sent-log/advertiser-sent-log-slice";

function AdvertiserSentLogsTable() {
    const columns = useMemo(() => columnConfig, []);
    const data = useSelector(state => state.advertiserSentLog.advertiserSentLogs);
    const loading = useSelector(state => state.advertiserSentLog.loading);;
    const pageCount = useSelector(state => state.advertiserSentLog.pageCount);
    const totalCount = useSelector(state => state.advertiserSentLog.totalCount);
    const campaignFilterValue = useSelector(state => state.advertiserSentLog.campaignFilterValue);   
    const advertiserFilterValue = useSelector(state => state.advertiserSentLog.advertiserFilterValue);    
    const publisherFilterValue = useSelector(state => state.advertiserSentLog.publisherFilterValue);    
    const refreshTable = useSelector(state => state.advertiserSentLog.refreshTable);

    const dispatch = useDispatch();

    useEffect(() => {      
        dispatch(setCampaignFilterValue({campaign: ''}));              
        dispatch(setAdvertiserFilterValue({advertiser: ''}));         
        dispatch(setPublisherFilterValue({publisher: ''}));         
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchAdvertiserSentLogs({
            pageSize, pageIndex, campaignFilterValue, publisherFilterValue, advertiserFilterValue 
        }));
    }, [dispatch, refreshTable, campaignFilterValue, publisherFilterValue, advertiserFilterValue          
    ]);

    const getSelectedConversionLogIds = useCallback(({ selectedIds }) => {
    }, [dispatch])


    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSelectedConversionLogIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={[]}
                hideColumnSelection={true}
            />
        </>
    );
}

export default AdvertiserSentLogsTable
 