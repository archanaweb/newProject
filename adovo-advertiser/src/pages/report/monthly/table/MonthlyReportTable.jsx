import React, {useEffect, useMemo, useState, useCallback} from 'react';
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { columnConfig } from '../monthly-report-config';
import {
    fetchMonthlyReport,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setCurrencyFilterValue,
    setSelectedIds
} from "../../../../redux/reducers/report/monthly-report-slice";

function MonthlyReportTable() {
    const [reportColumns, _] = useState(columnConfig);
    const columns = useMemo(() => reportColumns, [reportColumns]);
    const data = useSelector(state => state.monthlyReport.monthlyReports);
    const loading = useSelector(state => state.monthlyReport.loading);
    const pageCount = useSelector(state => state.monthlyReport.pageCount);
    const totalCount = useSelector(state => state.monthlyReport.totalCount);
    const campaignFilterValue = useSelector(state => state.monthlyReport.campaignFilterValue);
    const goalFilterValue = useSelector(state => state.monthlyReport.goalFilterValue);
    const publisherFilterValue = useSelector(state => state.monthlyReport.publisherFilterValue);
    const advertiserFilterValue = useSelector(state => state.monthlyReport.advertiserFilterValue);
    const managerFilterValue = useSelector(state => state.monthlyReport.managerFilterValue);
    const currencyFilterValue = useSelector(state => state.monthlyReport.currencyFilterValue);
    const refreshTable = useSelector(state => state.monthlyReport.refreshTable);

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
        dispatch(fetchMonthlyReport({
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
                hiddenColumns={[]}
                hideColumnSelection
            />
        </>
    );
}

export default MonthlyReportTable;
