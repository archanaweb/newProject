import { useState } from 'react';
import { format } from 'date-fns';
import {Link} from 'react-router-dom';
import * as Yup from 'yup';
import CheckPermission from '../../components/UI/CheckPermission';
import { UPDATE_CAMPAIGN } from '../../constants/permission';
import useAdvertiser from '../../hooks/useAdvertiser';
import { REQ_FIELD_ERROR_MSG } from '../../constants/constants';

export const columnConfig = [
    {
        Header: 'Id',
        accessor: 'appId',
    },
    {
        Header: 'Title',
        accessor: 'title',
        Cell: ({ value, row }) => {
            return (<>
                <Link className="link-text" to={`/campaign/detail/${row.values.id}`}>{`${value}`}</Link>
            </>)
        }
    },
    {
        Header: 'Categories',
        accessor: 'categoryList',
    },
    // {
    //     Header: 'Visibility',
    //     accessor: 'privacy',
    // },
    {
        Header: 'Advertiser',
        accessor: 'advertiserId',
        Cell: ({ value}) => {
            const getAdvertiser = useAdvertiser();
            return (<>
                <Link className="link-text" to={`/advertiser/detail/${value}`}>{`${getAdvertiser(value)}`}</Link>
            </>)
        }
    },
    {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }) => {
            return (
              <>
                <p
                  className={
                    value === 'ACTIVE' ? 'statusActive mb-0' : 'statusInactive mb-0'
                  }
                >
                  {value}
                </p>
              </>
            );
          },
    },

    {
        Header: 'Objective',
        accessor: 'objective',
    },
    {
        Header: 'Privacy',
        accessor: 'privacy',
    },
    {
        Header: 'Currency',
        accessor: 'paymentCurrency',
    },
    {
        Header: 'Revenue',
        accessor: 'revenue',
    },
    {
        Header: 'Payout',
        accessor: 'payout',
    },
    {
        Header: 'Countries',
        accessor: 'geoList',
    },
    {
        Header: 'External Id',
        accessor: 'externalOfferId',
    },
    {
        Header: 'Manager Id',
        accessor: 'managerId',
    },
    // {
    //     Header: 'Expiry Date',
    //     accessor: 'expiryDate',
    //     Cell: ({ value }) => {
    //         return (<>
    //             <span>{value && value!== '' ?  format(new Date(value), 'dd-MM-yyyy'): ''}</span>
    //         </>)
    //     }
    // },

    // {
    //     Header: 'Created',
    //     accessor: 'createdAt',
    //     Cell: ({ value }) => {
    //         return (<>
    //             <span>{format(new Date(value), 'dd-MM-yyyy')}</span><br/>
    //             <span>{format(new Date(value), 'HH:mm:ss')}</span>
    //         </>)
    //     }
    // },
    {
        Header: 'Action',
        Cell: ({ value, row }) => {
            const [show, setShow] = useState('none');
            return (<>
                <div className='dropdown text-right'>
                    <svg onClick={() => show === 'none'? setShow('block'): setShow('none')} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#b9b9b9" className="bi bi-three-dots-vertical" viewBox="0 0 16 16">
                        <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"></path>
                    </svg>
                    <div style={{display: show}} className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                        <Link to={`/campaign/detail/${row.values.id}`} className="dropdown-item">
                            <i className="ti-user mr-2"></i> Detail
                        </Link> 
                        <CheckPermission permission={UPDATE_CAMPAIGN}> 
                            <Link to={`/campaign/add/${row.values.id}`} className="dropdown-item">
                                <i className="ti-user mr-2"></i> Edit
                            </Link>
                        </CheckPermission>
                        <div className="dropdown-divider"></div>
                    </div>
                </div>
            </>)
        }
    }
];

export const campaignInitialValues = {
    advertiserId: '',
    managerId: '',
    externalOfferId: '',
    title: '',   
    description: '',
    privateNotes: '',
    campaignTerm: '',
    trafficSourceList: [], 
    status: '', 
    notifyStatusChange: false, 
    privacy: '', 
    startDate: '',
    endDate: '',
    dailyStartStop: false,
    startTime: '',
    stopTime: '',
    categoryList: [],   
    previewUrl: '',
    trackingUrl: '',
    trafficBackUrl:'',
    paymentType: '',
    paymentCurrency: '',
    revenue: '',
    payout: '',
    goal: 'Default',
    geoList: [],
    appName: '',
    appId: '',
    redirectType: '',
    clickImpressionSessionLifespan: '',
    minimumClickImpressionSessionLifespan: '',
    deviceList: [],
    allowDeepLink: false,
    allowImpression: false
}

export const validationSchemaAdd = Yup.object({
    // objective: Yup.string()
    //     .required(REQ_FIELD_ERROR_MSG),
    title: Yup.string()
        .min(2, 'Minimum should be 2 characters')
        .required(REQ_FIELD_ERROR_MSG),
    status: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),
    advertiserId: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),      
    privacy: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),  

    // trackingUrl: Yup.string()
    //     .required(REQ_FIELD_ERROR_MSG),
    
    paymentType: Yup.string()
        .required(REQ_FIELD_ERROR_MSG), 
    paymentCurrency: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),   
    revenue: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),      
    payout: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),  
    goal: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),
    // geoList: Yup.array()
    //     .min(1, REQ_FIELD_ERROR_MSG)
    //     .required(REQ_FIELD_ERROR_MSG),
});

export const validationSchemaEdit = Yup.object({
    objective: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),
    title: Yup.string()
        .min(2, 'Minimum should be 2 characters')
        .required(REQ_FIELD_ERROR_MSG),
    status: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),
    advertiserId: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),      
    privacy: Yup.string()
        .required(REQ_FIELD_ERROR_MSG),  

});



export const StatusOptions = [
    { value: 'APPROVED', label: 'Approved' },
    { value: 'PAUSED', label: 'Paused' },
    { value: 'ENDED', label: 'Ended' },
];
export const VisibilityOptions = [
    { value: 'PUBLIC', label: 'Public' },
    { value: 'PRIVATE', label: 'Private' },
    { value: 'REQUIRED APPROVAL', label: 'Public + Required Approval' },
];

export const PrivacyOptions = [
    { value: 'PUBLIC', label: 'Public' },
    { value: 'PRIVATE', label: 'Private' },
    { value: 'REQUIRED_APPROVAL', label: 'Required Approval' },
];

export const ConversionTrackingOptions = [
    { value: 'traklead.com', label: 'traklead.com' },
];

export const PrimaryDomainOptions = [
    { value: 'traklead.com', label: 'traklead.com' },
];

export const TimezoneOptions = [
    { value: 'GMT +4:00', label: '(GMT +4:00) Abu Dhabi, Muscat, Baku, Tbilisi' },
    { value: 'GMT +4:30', label: '(GMT +4:30) Kabul' },
    { value: 'GMT +5:00', label: '(GMT +5:00) Ekaterinburg, Islamabad, Karachi, Tashkent' },
    { value: 'GMT +5:30', label: '(GMT +5:30) Bombay, Calcutta, Madras, New Delhi' },
    { value: 'GMT +5:45', label: '(GMT +5:45) Kathmandu, Pokhara' },
    { value: 'GMT +6:00', label: 'Almaty, Dhaka, Colombo' },
];

export const PaymentTypeOptions = [
    { value: 'CPC', label: 'CPC (Fixed Payout)' },
    { value: 'CPL', label: 'CPL (Fixed Payout)' },
    { value: 'CPS', label: 'CPS (Revenue Share)' },
    { value: 'CPI', label: 'CPI (Fixed Payout)' },
    { value: 'CPA', label: 'CPA (Fixed Payout)' },
];

export const PaymentCurrencyOptions = [
    { value: 'USD', label: 'USD' },
    { value: 'EURO', label: 'EURO' },
    { value: 'GBP', label: 'GBP' },
    { value: 'AUD', label: 'AUD' },
    { value: 'INR', label: 'INR' },
];

export const ConversionFlowLanguageWiseOptions = [
    { value: 'German', label: 'German' },
    { value: 'Spanish', label: 'Spanish' },
    { value: 'French', label: 'French' },
    { value: 'Portuguese (Brazil)', label: 'Portuguese (Brazil)' },
    { value: 'Italian', label: 'Italian' },
    { value: 'Russian', label: 'Russian' },
    { value: 'Chinese', label: 'Chinese' },
    { value: 'Vietnamese', label: 'Vietnamese' },
    { value: 'Arabic', label: 'Arabic' },
    { value: 'Bangla', label: 'Bangla' },
    { value: 'Japanese', label: 'Japanese' },
];

export const duplicateClickActionOptions = [
    { value: 'Blank Page', label: 'Blank Page' },
    { value: 'Fallback URL', label: 'Fallback URL' },
];

export const RedirectTypeOptions = [
    { value: '302', label: '302' },
];

export const DevicesOptions = [
    { value: 'Mobile', label: 'Mobile' },
    { value: 'Desktop', label: 'Desktop' },
    { value: 'Tablet', label: 'Tablet' },
];

export const OperatingSystemOptions = [
    { value: 'All', label: 'All' },
    { value: 'Android', label: 'Android' },
    { value: 'iOS', label: 'iOS' },
    { value: 'Windows OS', label: 'Windows OS' },
    { value: 'Mac OS', label: 'Mac OS' },
];

export const DeepLinkOptions = [
    { value: 'Enabled', label: 'Enabled' },
    { value: 'Disabled', label: 'Disabled' },
];

export const conversionStatus = [
    { value: 'DRAFT', label: 'DRAFT' },
    { value: 'PENDING', label: 'PENDING' },
    { value: 'APPROVED', label: 'APPROVED' },
    { value: 'DECLINED', label: 'DECLINED' },
    { value: 'HOLD', label: 'HOLD' },
];

export const daysTimezoneOptions = [
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
    { value: 'Saturday', label: 'Saturday' },
    { value: 'Sunday', label: 'Sunday' },
];