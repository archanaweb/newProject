import React, {useEffect, useMemo, useState, useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { getSelectedClickColumnsFromLocalStorage } from "../../../../services/localStorage";
import { columnConfig, otherColumnConfig } from '../clickConfig';
import {
    fetchClicks,
    setStatusFilterValue,
    setCampaignFilterValue,
} from "../../../../redux/reducers/click/clickSlice";
import ColumnFilter from "./ColumnFilter";

const ClickTable = ({type, hiddenColumns}) => {
    const [clickColumns, setClickColumns] = useState(columnConfig);
    const [otherClickColumns, setOtherClickColumns] = useState([]);
    const columns = useMemo(() => clickColumns, [clickColumns]);
    const data = useSelector(state => state.click.clicks);
    const loading = useSelector(state => state.click.loading);
    const pageCount = useSelector(state => state.click.pageCount);
    const totalCount = useSelector(state => state.click.totalCount);
    const statusFilterValue = useSelector(state => state.click.statusFilterValue);
    const campaignFilterValue = useSelector(state => state.click.campaignFilterValue);
    const clickIdSearchValue = useSelector(state => state.click.clickIdSearchValue);
    const refreshTable = useSelector(state => state.click.refreshTable);
    const showModal = useSelector(state => state.modal.showModal);

    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(setStatusFilterValue({status: ''})); 
        dispatch(setCampaignFilterValue({campaign: ''})); 
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchClicks({
            pageSize, pageIndex, statusFilterValue, campaignFilterValue, clickIdSearchValue, type
        }));
    }, [dispatch, refreshTable, statusFilterValue, campaignFilterValue, clickIdSearchValue, type]);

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

export default ClickTable
