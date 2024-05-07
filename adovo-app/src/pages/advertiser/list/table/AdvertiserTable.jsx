import React, { useEffect, useMemo, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import Table from '../../../../components/Table/Table';
import { columnConfig } from '../../advertiserConfig';
import {
  fetchAdvertiser,
  setSelectedAdvertiserIds,
  setStatusFilterValue,
  setManagerFilterValue,
  setCountryFilterValue,
} from '../../../../redux/reducers/advertiser/advertiserSlice';

const AdvertiserTable = () => {
  const columns = useMemo(() => columnConfig, []);
  const data = useSelector((state) => state.advertiser.advertisers);
  const loading = useSelector((state) => state.advertiser.loading);
  const pageCount = useSelector((state) => state.advertiser.pageCount);
  const totalCount = useSelector((state) => state.advertiser.totalCount);
  const statusFilterValue = useSelector(
    (state) => state.advertiser.statusFilterValue
  );
  const countryFilterValue = useSelector(
    (state) => state.advertiser.countryFilterValue
  );
  const managerFilterValue = useSelector(
    (state) => state.advertiser.managerFilterValue
  );
  const refreshTable = useSelector((state) => state.advertiser.refreshTable);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setStatusFilterValue({ status: '' }));
    dispatch(dispatch(setManagerFilterValue({ manager: '' })));
    dispatch(setCountryFilterValue({ country: '' }));
  }, [dispatch]);

  const fetchData = useCallback(
    ({ pageSize, pageIndex }) => {
      dispatch(
        fetchAdvertiser({
          pageSize,
          pageIndex,
          statusFilterValue,
          countryFilterValue,
          managerFilterValue,
        })
      );
    },
    [
      dispatch,
      refreshTable,
      statusFilterValue,
      countryFilterValue,
      managerFilterValue,
    ]
  );

  const getSelectedAdvertiserIds = useCallback(
    ({ selectedIds }) => {
      dispatch(
        setSelectedAdvertiserIds({ selectedAdvertiserIds: selectedIds })
      );
    },
    [dispatch]
  );

  return (
    <>
      <Table
        columns={columns}
        data={data}
        fetchData={fetchData}
        setSelectedIds={getSelectedAdvertiserIds}
        loading={loading}
        totalCount={totalCount}
        pageCount={pageCount}
        hiddenColumns={['id']}
      />
    </>
  );
};

export default AdvertiserTable;
