import React, {useMemo, useCallback} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../../components/Table/Table";
import { columnConfig } from "../../managerConfig";
import { fetchUsers, setSelectedUserIds } from "../../../../redux/reducers/auth/userDetailSlice";

const ManagerTable  = () => {
    const columns = useMemo(() => columnConfig, []);
    const data = useSelector(state => state.userDetail.users);
    const loading = useSelector(state => state.userDetail.loading);
    const pageCount = useSelector(state => state.userDetail.pageCount);
    const totalCount = useSelector(state => state.userDetail.totalCount);
    const statusFilterValue = useSelector(state => state.userDetail.statusFilterValue);
    const refreshTable = useSelector(state => state.userDetail.refreshTable);

    const dispatch = useDispatch();

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchUsers({pageSize, pageIndex, statusFilterValue}));
    }, [dispatch, refreshTable, statusFilterValue]);

    const getSelectedUserIds = useCallback(({ selectedIds }) => {
        dispatch(setSelectedUserIds({selectedUserIds : selectedIds}));
    }, [dispatch]);

    
    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSelectedUserIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={['id', 'lastName']}
            />
        </>
    );
}

export default ManagerTable;