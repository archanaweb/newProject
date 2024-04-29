import React, {useEffect, useMemo, useState, useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { getSelectedClickColumnsFromLocalStorage } from "../../../../services/localStorage";
import { columnConfig, otherColumnConfig } from '../conversionConfig';
import {
    fetchConversion,
    setStatusFilterValue,
    setCampaignFilterValue,
    setGoalFilterValue,
    setConversionIdSearchValue
} from "../../../../redux/reducers/conversion/conversionSlice";
import ColumnFilter from "./ColumnFilter";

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
    const conversionIdSearchValue = useSelector(state => state.conversion.conversionIdSearchValue);
    const refreshTable = useSelector(state => state.conversion.refreshTable);
    const showModal = useSelector(state => state.modal.showModal);

    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(setStatusFilterValue({status: ''})); 
        dispatch(setGoalFilterValue({goal: ''})); 
        dispatch(setConversionIdSearchValue({conversionId: ''})); 
        dispatch(setCampaignFilterValue({campaign: ''})); 
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchConversion({
            pageSize, pageIndex, goalFilterValue, campaignFilterValue, statusFilterValue, conversionIdSearchValue
        }));
    }, [dispatch, refreshTable, goalFilterValue, campaignFilterValue, statusFilterValue, conversionIdSearchValue]);

    const getSelectedClickIds = useCallback(({ selectedIds }) => {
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
                hideColumnSelection={true}
            />
        </>
    );
} 

export default ConversionTable
