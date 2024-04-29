import { Link } from "react-router-dom";
import useAdvertiser from "../../../hooks/useAdvertiser";
import useCampaign from "../../../hooks/useCampaign";
import usePublisher from "../../../hooks/usePublisher";

import { format } from 'date-fns';


export const columnConfig = [
    {
        Header: 'Date',
        accessor: 'createdAt',
        Cell: ({ value }) => {
            return (<>
                <span>{format(new Date(value), 'dd-MM-yyyy')}</span><br/>
                <span>{format(new Date(value), 'HH:mm:ss')}</span>
            </>)
        }
    },
    {
        Header: 'Click Id',
        accessor: 'clickId',
    },
    {
        Header: 'Campaign',
        accessor: 'campaignId',
        Cell: ({ value}) => {
            const getCampaign = useCampaign();
            return (<>
                <Link className="link-text" to={`/campaign/detail/${value}`}>{`#${value} ${getCampaign(value)}`}</Link>
            </>)
        }
    },
    {
        Header: 'Advertiser',
        accessor: 'advertiserId',
        Cell: ({ value}) => {
            const getAdvertiser = useAdvertiser();
            return (<>
                <Link className="link-text" to={`/advertiser/detail/${value}`}>{`#${value} ${getAdvertiser(value)}`}</Link>
            </>)
        }
    },
    {
        Header: 'Publisher',
        accessor: 'publisherId',
        Cell: ({ value}) => {
            const getPublisher = usePublisher();
            return (<>
                <Link className="link-text" to={`/publisher/detail/${value}`}>{`#${value} ${getPublisher(value)}`}</Link>
            </>)
        }
    },
    {
        Header: 'Postback Url',
        accessor: 'postbackUrl',
    },
    {
        Header: 'IP',
        accessor: 'ip',
    },
    {
        Header: 'Status',
        accessor: 'status',
    },
    {
        Header: 'Reason',
        accessor: 'reason',
    }
    
];

