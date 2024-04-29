import { format } from 'date-fns';
import { Link } from 'react-router-dom';


export const columnConfig = [
    {
        Header: 'Id',
        accessor: 'id',
    },
    {
        Header: 'Title',
        accessor: 'title',
        Cell: ({ value, row }) => {
            return (<>
                <Link className="link-text" to={`/campaign/detail/${row.values.id}`}>{`#${row.values.id} ${value}`}</Link>
            </>)
        }
    },
    {
        Header: 'Visibility',
        accessor: 'privacy',
    },
    {
        Header: 'Currency',
        accessor: 'currency',
    },
    {
        Header: 'Payout',
        accessor: 'payout',
    },
    {
        Header: 'Objective',
        accessor: 'objective',
    },
    {
        Header: 'Targeting',
        accessor: 'targeting',       
    },
    {
        Header: 'Categories',
        accessor: 'categories',
    },
    {
        Header: 'Expiry Date',
        accessor: 'expiryDate',
        Cell: ({ value }) => {
            return (<>
                <span>{format(new Date(value), 'dd-MM-yyyy')}</span>
            </>)
        }
    }    
];


