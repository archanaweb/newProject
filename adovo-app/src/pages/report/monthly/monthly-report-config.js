import {Link} from 'react-router-dom';

export const columnConfig = [
    {
        Header: 'MONTH',
        accessor: 'month',
    },
    {
        Header: 'TRAFFIC',
        columns: [
            {
                Header: 'GROSS',
                accessor: 'traffic.gross',
            },
            {
                Header: 'UNIQUE',
                accessor: 'traffic.unique',
            },
            {
                Header: 'FALLBACK',
                accessor: 'traffic.fallback',
            }    
        ]
    },
    {
        Header: 'IMPRESSIONS',
        accessor: 'impressions',
    },
    {
        Header: 'APPROVED',
        columns: [
            {
                Header: 'QTY',
                accessor: 'approved.qty',
            },
            {
                Header: 'REVENUE',
                accessor: 'approved.revenue',
            }   
        ]
    },
    {
        Header: 'HOLD',
        columns: [
            {
                Header: 'QTY',
                accessor: 'hold.qty',
            },
            {
                Header: 'REVENUE',
                accessor: 'hold.revenue',
            }   
        ]
    },
    {
        Header: 'PENDING',
        columns: [
            {
                Header: 'QTY',
                accessor: 'pending.qty',
            },
            {
                Header: 'REVENUE',
                accessor: 'pending.revenue',
            }   
        ]
    },
    {
        Header: 'DECLINED',
        columns: [
            {
                Header: 'QTY',
                accessor: 'decline.qty',
            },
            {
                Header: 'REVENUE',
                accessor: 'decline.revenue',
            }   
        ]
    },
    {
        Header: 'CR',
        accessor: 'cr',
    },
    {
        Header: 'EPC',
        accessor: 'epc',
    },
    {
        Header: 'ECPM',
        accessor: 'ecpm',
    },
    {
        Header: 'TOTAL CONVERSIONS',
        columns: [
            {
                Header: 'QTY',
                accessor: 'total.qty',
            },
            {
                Header: 'REVENUE',
                accessor: 'total.revenue',
            },
            {
                Header: 'PAYOUT',
                accessor: 'total.payout',
            },
            {
                Header: 'EARNING',
                accessor: 'total.earning',
            }    
        ]
    },
];
