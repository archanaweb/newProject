import React, {useEffect} from "react";
import {useTable, usePagination, useRowSelect} from "react-table";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

import { TableWrapper, TablePaginate } from "./TableStyle";
import Checkbox from "./Checkbox";

const Table = ({columns, data, fetchData, setSelectedIds, loading, totalCount, pageCount: controlledPageCount, hiddenColumns, hideColumnSelection}) => {
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        prepareRow,
        page,
        canPreviousPage,
        canNextPage,
        pageCount,
        gotoPage,
        nextPage,
        previousPage,
        setPageSize,
        selectedFlatRows,
        state: { pageIndex, pageSize },
      } = useTable(
        {
          columns,
          data,
          initialState: { pageIndex: 0, pageSize: 15, hiddenColumns: hiddenColumns  },
          manualPagination: true,
          pageCount: controlledPageCount,
        },
        usePagination,
        useRowSelect,
        hooks => { hideColumnSelection? 
            hooks.visibleColumns.push(columns => [
                ...columns
            ])
            :
            hooks.visibleColumns.push(columns => [
                {
                id: 'selection',
                Header: ({ getToggleAllRowsSelectedProps }) => (
                    <Checkbox {...getToggleAllRowsSelectedProps()} />
                ),
                Cell: ({ row }) => <Checkbox {...row.getToggleRowSelectedProps()} />
                },
                ...columns
            ])
        }
      );

      // Listen for changes in pagination and use the state to fetch our new data
        useEffect(() => {
            fetchData({ pageIndex, pageSize })
        }, [fetchData, pageIndex, pageSize]);

        useEffect(() => {
            const selectedIds = selectedFlatRows.map(selectedFlatRow => selectedFlatRow.values.id);
            setSelectedIds({ selectedIds})
        }, [selectedFlatRows, setSelectedIds]);


      return(
          <>            
            <TableWrapper className="fancyScroll">
                <div className="table-responsive">
                    <table {...getTableProps()} className="table table-borderless table-centered table-nowrap">
                        <thead>
                            {headerGroups.map(headerGroup => (
                                <tr {...headerGroup.getHeaderGroupProps()}>
                                    {headerGroup.headers.map(column => (
                                    <th {...column.getHeaderProps()}>
                                        {column.render('Header')}
                                    </th>
                                    ))}
                                </tr>
                            ))}   
                        </thead>
                        {loading ? (
                                <tbody>
                                    <tr>
                                        {new Array(columns.length).fill([1]).flat().map((i, index) => <td key={index}><Skeleton count={pageSize}/></td>)}
                                    </tr>
                                </tbody>
                                ) : 
                            <tbody {...getTableBodyProps()}>
                                {page.map((row, i) => {
                                    prepareRow(row)
                                    return (
                                        <tr {...row.getRowProps()}>
                                            {row.cells.map(cell => {
                                                return <td {...cell.getCellProps()}>{cell.render('Cell')}</td>
                                            })}
                                        </tr>
                                    )
                                })}
                            </tbody>
                        }
                    </table>
                </div>
            </TableWrapper>
            <TablePaginate className="pagination justigy-content-between p-2">
                <div className="totalResult col-lg-5">
                  <p className="m-0 mt-2">
                        Showing {pageIndex === 0 ? (totalCount === 0? 0 : 1) : pageIndex*pageSize + 1} - 
                            {pageIndex === 0 ? (pageSize > totalCount ? totalCount: pageSize) : (pageIndex*pageSize + page.length > totalCount? totalCount : pageIndex*pageSize + page.length)}  
                            {' '} of {' '}{totalCount}{' '} results
                  </p>
                </div>
                <div className="col-lg-7 d-flex justify-content-end gap-1">
                    <button onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
                    {'<<'}
                    </button>{' '}
                    <button onClick={() => previousPage()} disabled={!canPreviousPage}>
                    {'<'}
                    </button>{' '}
                    <span className="pageIndex">{pageIndex + 1}</span>
                    <button onClick={() => nextPage()} disabled={!canNextPage}>
                    {'>'}
                    </button>{' '}
                    <button onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
                    {'>>'}
                    </button>{' '}
                    <span className="goToPage">
                     Go to page:{' '}
                    <input
                        type="number"
                        defaultValue={pageIndex + 1}
                        onChange={e => {
                        const page = e.target.value ? Number(e.target.value) - 1 : 0
                        gotoPage(page)
                        }}
                        style={{ width: '70px' }}
                    />
                    </span>{' '}
                    <select
                    value={pageSize}
                    onChange={e => {
                        setPageSize(Number(e.target.value))
                    }}
                    >
                    {[15, 25, 50].map(pageSize => (
                        <option key={pageSize} value={pageSize}>
                        Show {pageSize}
                        </option>
                    ))}
                    </select>
                </div>
            </TablePaginate>
      </>
      );

    
}

export default Table;