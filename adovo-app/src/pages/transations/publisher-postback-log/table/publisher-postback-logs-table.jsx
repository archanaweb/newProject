import React, {useEffect, useMemo, useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { columnConfig } from '../publisher-postback-logs-config';

import {
    fetchPublisherPostbackLogs,
    setCampaignFilterValue,
    setPublisherFilterValue,   
    setAdvertiserFilterValue
} from "../../../../redux/reducers/publisher-postback-log/publisher-postback-log-slice";

const PublisherPostbackLogsTable = () => {
    const columns = useMemo(() => columnConfig, []);
    const data = useSelector(state => state.publisherPostbackLog.publisherPostbackLogs);
    const loading = useSelector(state => state.publisherPostbackLog.loading);
    const pageCount = useSelector(state => state.publisherPostbackLog.pageCount);
    const totalCount = useSelector(state => state.publisherPostbackLog.totalCount);
    const campaignFilterValue = useSelector(state => state.publisherPostbackLog.campaignFilterValue);   
    const publisherFilterValue = useSelector(state => state.publisherPostbackLog.publisherFilterValue);   
    const advertiserFilterValue = useSelector(state => state.publisherPostbackLog.advertiserFilterValue);    
    const refreshTable = useSelector(state => state.publisherPostbackLog.refreshTable);
    const dispatch = useDispatch();

    useEffect(() => {  
        dispatch(setCampaignFilterValue({campaign: ''}));              
        dispatch(setPublisherFilterValue({publisher: ''}));              
        dispatch(setAdvertiserFilterValue({advertiser: ''}));         
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchPublisherPostbackLogs({
            pageSize, pageIndex, campaignFilterValue, publisherFilterValue, advertiserFilterValue 
        }));
    }, [dispatch, refreshTable, campaignFilterValue, publisherFilterValue, advertiserFilterValue          
    ]);

    const getSelectedPublisherPostbackLogIds = useCallback(({ selectedIds }) => {
    }, [dispatch])


    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSelectedPublisherPostbackLogIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={[]}
                hideColumnSelection={true}
            />
        </>
    );
}

export default PublisherPostbackLogsTable
 