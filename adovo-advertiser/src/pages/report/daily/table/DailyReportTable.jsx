import React, {useEffect, useMemo, useState, useCallback} from 'react';
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { columnConfig } from '../daily-report-config';
import {
    fetchDailyReport,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setCurrencyFilterValue,
    setSelectedIds,
    refreshTable,
} from "../../../../redux/reducers/report/daily-report-slice";

function DailyReportTable() {
    const [reportColumns, _] = useState(columnConfig);
    const columns = useMemo(() => reportColumns, [reportColumns]);
    const data = useSelector(state => state.dailyReport.dailyReports);
    const loading = useSelector(state => state.dailyReport.loading);
    const pageCount = useSelector(state => state.dailyReport.pageCount);
    const totalCount = useSelector(state => state.dailyReport.totalCount);
    const campaignFilterValue = useSelector(state => state.dailyReport.campaignFilterValue);
    const goalFilterValue = useSelector(state => state.dailyReport.goalFilterValue);
    const publisherFilterValue = useSelector(state => state.dailyReport.publisherFilterValue);
    const advertiserFilterValue = useSelector(state => state.dailyReport.advertiserFilterValue);
    const managerFilterValue = useSelector(state => state.dailyReport.managerFilterValue);
    const currencyFilterValue = useSelector(state => state.dailyReport.currencyFilterValue);
    const refreshTable = useSelector(state => state.dailyReport.refreshTable);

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
        dispatch(fetchDailyReport({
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

export default DailyReportTable;
