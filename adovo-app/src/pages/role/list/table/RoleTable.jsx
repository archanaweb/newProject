import React, {useState, useMemo, useCallback, useEffect} from "react";

import Table from "../../../../components/Table/Table";
import { columnConfig } from "../../roleConfig";
import { notifyError } from "../../../../services/notification";
import axios from "../../../../services/axios";
import { BASE_SERVER_URL } from "../../../../constants/constants";

const RoleTable  = () => {
    const columns = useMemo(() => columnConfig, []);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalCount, setTotalCount] = useState(1);

    const fetchData = useCallback(({ pageSize, pageIndex }) => {
    }, []);

    const getSelectedUserIds = useCallback(({ selectedIds }) => {
    }, []);

    useEffect(() => {
        async function fetchUserRoles() {
            try {
                setLoading(true);
                const {data} = await axios.get(`${BASE_SERVER_URL}/roles`);
                setData(data.items);
                setLoading(false);
                setTotalCount(data.count);
            } catch(error) {
                notifyError("Error while fetching user roles");
            }
        }
        fetchUserRoles();
    }, []);

    return (
        <>
            <Table 
                columns={columns}
                data={data}
                fetchData={fetchData}
                setSelectedIds={getSelectedUserIds}
                loading={loading}
                totalCount={totalCount}
                pageCount={1}
                hiddenColumns={['id']}
            />
        </>
    );
}

export default RoleTable;