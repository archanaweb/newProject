import React, {useEffect, useMemo, useState, useCallback} from 'react'
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { columnConfig } from '../CampaignReportConfig';
import {
    fetchCampaignReport,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setSelectedIds
} from "../../../../redux/reducers/report/campaign-report-slice";

function CampaignReportTable() {
    const [reportColumns, _] = useState(columnConfig);
    const columns = useMemo(() => reportColumns, [reportColumns]);
    const data = useSelector(state => state.campaignReport.campaignReports);
    const loading = useSelector(state => state.campaignReport.loading);
    const pageCount = useSelector(state => state.campaignReport.pageCount);
    const totalCount = useSelector(state => state.campaignReport.totalCount);
    const campaignFilterValue = useSelector(state => state.campaignReport.campaignFilterValue);
    const goalFilterValue = useSelector(state => state.campaignReport.goalFilterValue);
    const publisherFilterValue = useSelector(state => state.campaignReport.publisherFilterValue);
    const advertiserFilterValue = useSelector(state => state.campaignReport.advertiserFilterValue);
    const managerFilterValue = useSelector(state => state.campaignReport.managerFilterValue);
    const currencyFilterValue = useSelector(state => state.campaignReport.currencyFilterValue);
    const refreshTable = useSelector(state => state.campaignReport.refreshTable);

    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(setCampaignFilterValue({campaign: ''})); 
        dispatch(setGoalFilterValue({goal: ''})); 
        dispatch(setPublisherFilterValue({publisher: ''})); 
        dispatch(setAdvertiserFilterValue({advertiser: ''})); 
        dispatch(setManagerFilterValue({manager: ''})); 
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchCampaignReport({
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
                hiddenColumns={['campaignId']}
                hideColumnSelection
            />
        </>
    );
}

export default CampaignReportTable
