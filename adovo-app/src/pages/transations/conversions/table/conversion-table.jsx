import React, {useEffect, useMemo, useState, useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { getSelectedClickColumnsFromLocalStorage } from "../../../../services/localStorage";
import { columnConfig, otherColumnConfig } from '../conversion-config';
import {
    fetchConversions,
    setSelectedConversionIds,
    setStatusFilterValue,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
} from "../../../../redux/reducers/conversion/conversions-slice";
import ColumnFilter from "./column-filter";

const ConversionTable = ({hiddenColumns}) => {
    const [clickColumns, setClickColumns] = useState(columnConfig);
    const [otherClickColumns, setOtherClickColumns] = useState([]);
    const columns = useMemo(() => clickColumns, [clickColumns]);
    const data = useSelector(state => state.conversion.conversions);
    const loading = useSelector(state => state.conversion.loading);
    const pageCount = useSelector(state => state.conversion.pageCount);
    const totalCount = useSelector(state => state.conversion.totalCount);
    const statusFilterValue = useSelector(state => state.conversion.statusFilterValue);
    const campaignFilterValue = useSelector(state => state.conversion.campaignFilterValue);
    const goalFilterValue = useSelector(state => state.conversion.goalFilterValue);
    const publisherFilterValue = useSelector(state => state.conversion.publisherFilterValue);
    const advertiserFilterValue = useSelector(state => state.conversion.advertiserFilterValue);
    const managerFilterValue = useSelector(state => state.conversion.managerFilterValue);
    const refreshTable = useSelector(state => state.conversion.refreshTable);
    const showModal = useSelector(state => state.modal.showModal);

    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(setStatusFilterValue({status: ''})); 
        dispatch(setCampaignFilterValue({campaign: ''})); 
        dispatch(setGoalFilterValue({goal: ''})); 
        dispatch(setPublisherFilterValue({publisher: ''})); 
        dispatch(setAdvertiserFilterValue({advertiser: ''})); 
        dispatch(setManagerFilterValue({manager: ''})); 
        
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchConversions({
            pageSize, pageIndex, statusFilterValue, campaignFilterValue,
            goalFilterValue, publisherFilterValue, advertiserFilterValue, 
            managerFilterValue
        }));
    }, [dispatch, refreshTable, statusFilterValue, campaignFilterValue,
         goalFilterValue, publisherFilterValue, advertiserFilterValue, 
         managerFilterValue 
    ]);

    const getSelectedClickIds = useCallback(({ selectedIds }) => {
        dispatch(setSelectedConversionIds({selectedConversionIds: selectedIds}));
    }, [dispatch]);

    useEffect(() => {
        const selectedClickColumns = getSelectedClickColumnsFromLocalStorage();
        if(selectedClickColumns) {
            const otherColums = [];
            selectedClickColumns.split(',')
                .filter(key => key && key !== '')
                .forEach(key => otherColums.push(otherColumnConfig[key]));
            setClickColumns([...columnConfig, ...otherColums]);
            setOtherClickColumns(otherColums);
        } else {
            setClickColumns([...columnConfig]);
        }
    }, []);

    return (
        <>  
            {showModal && (<ColumnFilter columns={otherClickColumns} setColumns={setClickColumns}/>)} 
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSelectedClickIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={hiddenColumns}
            />
        </>
    );
} 

export default ConversionTable
