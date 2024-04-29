import {Link} from 'react-router-dom';
import useAdvertiser from "../../../hooks/useAdvertiser";


export const columnConfig = [
    {
        Header: 'CAMPAIGN',
        accessor: 'campaignId',
    },
    {
        Header: 'CAMPAIGN',
        accessor: 'campaignTitle',
        Cell: ({ value, row }) => {
            return (<>
                <Link className="link-text" to={`/campaign/detail/${row.values.campaignId}`}>{`#${row.values.campaignId} ${value}`}</Link>
            </>)
        }
    },
    {
        Header: 'ADVERTISER',
        accessor: 'advertiserId',
        Cell: ({ value }) => {
            const getAdvertiser = useAdvertiser();
            return (<>
                <Link className="link-text" to={`/advertiser/detail/${value}`}>{`#${value} ${getAdvertiser(value)}`}</Link>
            </>)
        }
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
