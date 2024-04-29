import { format } from 'date-fns';
import {Link} from 'react-router-dom';
import {useDispatch} from 'react-redux';

import { showApproveOrDeclineCampaignDialog } from '../../../redux/reducers/campaign/campaignRequestSlice';

export const columnConfig = [
    {
        Header: 'Id',
        accessor: 'id',
    },
    {
        Header: 'Publisher Id',
        accessor: 'publisherId',
    },
    {
        Header: 'Campaign Id',
        accessor: 'campaignId',
    },
    {
        Header: 'Campaign',
        accessor: 'title',
        Cell: ({ value, row }) => {
            return (<>
                <Link className="link-text" to={`/campaign/detail/${row.values.campaignId}`}>{`#${row.values.campaignId} ${value}`}</Link>
            </>)
        }
    },
    {
        Header: 'Status',
        accessor: 'status',
    },
    {
        Header: 'Visibility',
        accessor: 'privacy',
    },
    {
        Header: 'Publisher',
        accessor: 'publisher',
        Cell: ({ value, row }) => {
            return (<>
                <Link className="link-text" to={`/publisher/detail/${row.values.publisherId}`}>{`#${row.values.publisherId} ${value}`}</Link>
            </>)
        }
    },
    {
        Header: 'Requested Date',
        accessor: 'createdAt',
        Cell: ({ value }) => {
            return (<>
                <span>{format(new Date(value), 'dd-MM-yyyy')}</span><br/>
            </>)
        }
    },
    {
        Header: 'Request Status',
        accessor: 'requestStatus',
    },
    {
        Header: 'Action',
        accessor: 'action',
        Cell: ({ value, row }) => {
            const dispatch = useDispatch();
            const show = (type) => dispatch(showApproveOrDeclineCampaignDialog({
                showDialog: true,
                id: row.values.campaignId,
                title: row.values.title,
                action: type,
                publisherId: row.values.publisherId}));
            return (<>
                <button className='btn-simple btn-approved' onClick={() => show('APPROVED')}>Approved</button>
                <button className='btn-simple btn-declined'onClick={() => show('DECLINED')} >Declined</button>
            </>)
        }
    }
];