import React, {useEffect, useMemo, useState, useCallback} from 'react';
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { columnConfig } from '../publisher-report-config';
import {
    fetchPublisherReport,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setCurrencyFilterValue,
    setSelectedIds,
    refreshTable,
} from "../../../../redux/reducers/report/publisher-report-slice";

function PublisherReportTable() {
    const [reportColumns, _] = useState(columnConfig);
    const columns = useMemo(() => reportColumns, [reportColumns]);
    const data = useSelector(state => state.publisherReport.publisherReports);
    const loading = useSelector(state => state.publisherReport.loading);
    const pageCount = useSelector(state => state.publisherReport.pageCount);
    const totalCount = useSelector(state => state.publisherReport.totalCount);
    const campaignFilterValue = useSelector(state => state.publisherReport.campaignFilterValue);
    const goalFilterValue = useSelector(state => state.publisherReport.goalFilterValue);
    const publisherFilterValue = useSelector(state => state.publisherReport.publisherFilterValue);
    const advertiserFilterValue = useSelector(state => state.publisherReport.advertiserFilterValue);
    const managerFilterValue = useSelector(state => state.publisherReport.managerFilterValue);
    const currencyFilterValue = useSelector(state => state.publisherReport.currencyFilterValue);
    const refreshTable = useSelector(state => state.publisherReport.refreshTable);

    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(setCampaignFilterValue({campaign: ''})); 
        dispatch(setGoalFilterValue({goal: ''})); 
        dispatch(setPublisherFilterValue({publisher: ''})); 
        dispatch(setAdvertiserFilterValue({advertiser: ''})); 
        dispatch(setManagerFilterValue({manager: ''})); 
        dispatch(setCurrencyFilterValue({currency: ''})); 
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchPublisherReport({
            pageSize,
            pageIndex,
            campaignFilterValue,
            goalFilterValue,
            publisherFilterValue,
            advertiserFilterValue, 
            managerFilterValue,
            currencyFilterValue
        }));
    }, [dispatch, refreshTable, campaignFilterValue, goalFilterValue, publisherFilterValue, advertiserFilterValue, managerFilterValue, currencyFilterValue]);

    const getSelectedIds = useCallback(({ selectedIds }) => {
        dispatch(setSelectedIds({setSelectedIds: selectedIds}));
    }, [dispatch]);

    return (
        <>  
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSelectedIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={['publisherId']}
                hideColumnSelection
            />
        </>
    );
}

export default PublisherReportTable
