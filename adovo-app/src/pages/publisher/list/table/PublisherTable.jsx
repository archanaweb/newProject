import React, {useMemo, useCallback,useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";

import Table from "../../../../components/Table/Table";
import {columnConfig} from '../../publisherConfig';
import { 
    fetchPublisher,
    setSelectedPublisherIds,
    setStatusFilterValue,
    setCountryFilterValue,
    setManagerFilterValue,
} from "../../../../redux/reducers/publisher/publisherSlice";

const PublisherTable  = () => {

    const columns = useMemo(() => columnConfig, []);
    const data = useSelector(state => state.publisher.publishers);
    const loading = useSelector(state => state.publisher.loading);
    const pageCount = useSelector(state => state.publisher.pageCount);
    const totalCount = useSelector(state => state.publisher.totalCount);
    const statusFilterValue = useSelector(state => state.publisher.statusFilterValue);
    const countryFilterValue = useSelector(state => state.publisher.countryFilterValue);
    const managerFilterValue = useSelector(state => state.publisher.managerFilterValue);
    const refreshTable = useSelector(state => state.publisher.refreshTable);
    const { status } = useParams();
    const dispatch = useDispatch();

    useEffect(() => {
        if(status) {
            dispatch(setStatusFilterValue({status}))
        } else {
            dispatch(setStatusFilterValue({status: ''}))   
        }
        dispatch(dispatch(setManagerFilterValue({manager: ''})))
        dispatch(setCountryFilterValue({country: ''}))
    }, [dispatch, status]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchPublisher({pageSize, pageIndex, statusFilterValue, countryFilterValue , managerFilterValue}));
    }, [dispatch, refreshTable, statusFilterValue, countryFilterValue, managerFilterValue]);

    const getSelectedPublisherIds = useCallback(({ selectedIds }) => {
        dispatch(setSelectedPublisherIds({selectedPublisherIds : selectedIds}));
    }, [dispatch])


    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSelectedPublisherIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={['id']}
            />
        </>
    );
}

export default PublisherTable;