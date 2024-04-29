import React, {useMemo, useCallback,useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";

import Table from "../../../components/Table/Table";
import { columnConfig } from "../GoalConfig";

import { 
    fetchGoals,
    setNameFilterValue,
} from "../../../redux/reducers/goal/goal-slice";

const GoalTable  = () => {

    const columns = useMemo(() => columnConfig, []);
    const data = useSelector(state => state.goal.goals);
    const loading = useSelector(state => state.goal.loading);
    const pageCount = useSelector(state => state.goal.pageCount);
    const totalCount = useSelector(state => state.goal.totalCount);
    const nameFilterValue = useSelector(state => state.goal.nameFilterValue);
    const refreshTable = useSelector(state => state.goal.refreshTable);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setNameFilterValue({name: ''}));
    }, [dispatch]);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
        dispatch(fetchGoals({
            pageSize, pageIndex, nameFilterValue
        }));
    }, [dispatch, refreshTable, nameFilterValue]);

    const getSetSelectedGoalIds = useCallback(({ selectedIds }) => {
    }, []);

    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSetSelectedGoalIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={pageCount}
                hiddenColumns={['id']}
                hideColumnSelection={true}
            />
        </>
    );
}

export default GoalTable;