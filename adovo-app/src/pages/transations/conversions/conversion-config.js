import { Link } from "react-router-dom";
import useAdvertiser from "../../../hooks/useAdvertiser";
import useManager from "../../../hooks/useManager";
import usePublisher from "../../../hooks/usePublisher";
import useCampaign from "../../../hooks/useCampaign";
import { format } from 'date-fns';

const Status = {
    "DRAFT": "Draft",
    "PENDING": "Pending",
    "APPROVED": "Approved",
    "DECLINED": "Declined",
    "HOLD": "Hold",
}
export const columnConfig = [
    {
        Header: 'Insight',
        accessor: 'insight',
    },
    {
        Header: 'Conversion Id',
        accessor: 'id',   
    },
    {
        Header: 'Click Id',
        accessor: 'clickId',
    },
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
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value}) => {
            return (<>
                {Status[value]}
            </>)
        }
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
        Header: 'Manager',
        accessor: 'managerId',
        Cell: ({ value}) => {
            const getManager = useManager();
            return (<>
                {getManager(value)}
            </>)
        }
    }
];

export const otherColumnConfig = {
    "goal": { Header: 'Goal', accessor: 'goal'},
    "revenue": { Header: 'Revenue', accessor: 'revenue' },
    "payout": { Header: 'Payout', accessor: 'payout' },
    "profit": { Header: 'Profit', accessor: 'profit' },  
    "affClickId": { Header: 'Affiliate Click ID', accessor: 'affClickId' },  
    "affId": { Header: 'Affiliate ID', accessor: 'affId' }, 

    "sourceId": { Header: 'Affiliate Source', accessor: 'sourceId' }, 
    "deepLinkUrl": { Header: 'Deep Link URL', accessor: 'deepLinkUrl' }, 
    "subId1": { Header: 'Affiliate Sub ID 1', accessor: 'subId1' }, 
    "subId2": { Header: 'Affiliate Sub ID 2', accessor: 'subId2' }, 
    "subId3": { Header: 'Affiliate Sub ID 3', accessor: 'subId3' }, 
    "subId4": { Header: 'Affiliate Sub ID 4', accessor: 'subId4' }, 
    "subId5": { Header: 'Affiliate Sub ID 5', accessor: 'subId5' }, 
    "affParam1": { Header: 'Affiliate Param 1', accessor: 'affParam1' }, 
    "affParam2": { Header: 'Affiliate Param 2', accessor: 'affParam2' }, 
    "affParam3": { Header: 'Affiliate Param 3', accessor: 'affParam3' }, 
    "affParam4": { Header: 'Affiliate Param 4', accessor: 'affParam4' }, 
    "affParam5": { Header: 'Affiliate Param 5', accessor: 'affParam5' }, 

    "saleAmount": { Header: 'Sale Amount', accessor: 'saleAmount' },
    "creativeId": { Header: 'Creative', accessor: 'creativeId' },
    "landingPageId": { Header: 'Landing Page', accessor: 'landingPageId' },
    "advTrackId": { Header: 'Advertiser Track ID', accessor: 'advTrackId' },
    "advOrderId": { Header: 'Advertiser Order ID', accessor: 'advOrderId' },
    "advUserId": { Header: 'Advertiser User ID', accessor: 'advUserId' },
    "advParam1": { Header: 'Advertiser Param 1', accessor: 'advParam1' },
    "advParam2": { Header: 'Advertiser Param 2', accessor: 'advParam2' },
    "advParam3": { Header: 'Advertiser Param 3', accessor: 'advParam3' },
    "advParam4": { Header: 'Advertiser Param 4', accessor: 'advParam4' },

    "ip": { Header: 'IP', accessor: 'ip' },
    "geo": { Header: 'Geo', accessor: 'geo' },
    "deviceType": { Header: 'Device Type', accessor: 'deviceType' },
    "deviceOs": { Header: 'Device OS', accessor: 'deviceOs' },
    "deviceOsVersion": { Header: 'Device OS Version', accessor: 'deviceOsVersion' },
    "browser": { Header: 'Browser', accessor: 'browser' },
    "browserVersion": { Header: 'Browser Version', accessor: 'browserVersion' },
    "idfa": { Header: 'IDFA', accessor: 'idfa' },
    "gaid": { Header: 'GAID', accessor: 'gaid' },
    
}

export const financialColumns = [
    { label: "Goal", accessor: "goal"},
    { label: 'Revenue', accessor: 'revenue'},
    { label: 'Payout', accessor: 'payout' },
    { label: 'Profit', accessor: 'profit' }        
];

export const affiliateColumns = [
    { label: "Affiliate Click ID", accessor: "affClickId" },
    { label: "Affiliate ID", accessor: "affId" },
    { label: 'Affiliate Source', accessor: 'sourceId' }, 
    { label: 'Deep Link URL', accessor: 'deepLinkUrl' }, 
    { label: 'Affiliate Sub ID 1', accessor: 'subId1' }, 
    { label: 'Affiliate Sub ID 2', accessor: 'subId2' }, 
    { label: 'Affiliate Sub ID 3', accessor: 'subId3' }, 
    { label: 'Affiliate Sub ID 4', accessor: 'subId4' }, 
    { label: 'Affiliate Sub ID 5', accessor: 'subId5' }, 
    { label: 'Affiliate Param 1', accessor: 'affParam1' }, 
    { label: 'Affiliate Param 2', accessor: 'affParam2' }, 
    { label: 'Affiliate Param 3', accessor: 'affParam3' }, 
    { label: 'Affiliate Param 4', accessor: 'affParam4' }, 
    { label: 'Affiliate Param 5', accessor: 'affParam5' }

];

export const advertiserOfferColumns = [
    { label: 'Sale Amount', accessor: 'saleAmount' },
    { label: 'Creative', accessor: 'creativeId' },
    { label: 'Landing Page', accessor: 'landingPageId' },
    { label: 'Advertiser Track ID', accessor: 'advTrackId' },
    { label: 'Advertiser Order ID', accessor: 'advOrderId' },
    { label: 'Advertiser User ID', accessor: 'advUserId' },
    { label: 'Advertiser Param 1', accessor: 'advParam1' },
    { label: 'Advertiser Param 2', accessor: 'advParam2' },
    { label: 'Advertiser Param 3', accessor: 'advParam3' },
    { label: 'Advertiser Param 4', accessor: 'advParam4' }
];

export const technicalColumns = [ 
    { label: 'IP', accessor: 'ip' },
    { label: 'Geo', accessor: 'geo' },
    { label: 'Device Type', accessor: 'deviceType' },
    { label: 'Device OS', accessor: 'deviceOs' },
    { label: 'Device OS Version', accessor: 'deviceOsVersion' },
    { label: 'Browser', accessor: 'browser' },
    { label: 'Browser Version', accessor: 'browserVersion' },
    { label: 'IDFA', accessor: 'idfa' },
    { label: 'GAID', accessor: 'gaid' },
];