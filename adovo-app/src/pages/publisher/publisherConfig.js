import {useState} from 'react';
import { format } from 'date-fns';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import CheckPermission from '../../components/UI/CheckPermission';
import { UPDATE_PUBLISHER } from '../../constants/permission';
import useManager from '../../hooks/useManager';

export const columnConfig = [
    {
        Header: 'Id',
        accessor: 'id',
    },
    {
        Header: 'Publisher',
        accessor: 'companyName',
        Cell: ({ value, row }) => {
            return (<>
                <Link className="link-text" to={`/publisher/detail/${row.values.id}`}>{`#${row.values.id} ${value}`}</Link>
            </>)
        }
    },
    {
        Header: 'Status',
        accessor: 'status',
        Cell: ({value}) => {
            return (
                <>
                    <p className={value === 'ACTIVE' ? 'statusActive mb-0' : 'statusInactive mb-0'}>{value}</p>
                </>
            )
        }
    },
    {
        Header: 'Email id',
        accessor: 'email',
    },
    {
        Header: 'Manager',
        accessor: 'managerId',
        Cell: ({ value }) => {
            const getManager = useManager();
            return (<>
                <Link className="link-text" to={`/manager/detail/${value}`}>{`#${value} ${getManager(value)}`}</Link>
            </>)
        }
    },
    {
        Header: 'Country',
        accessor: 'country',
    },
    {
        Header: 'Registered',
        accessor: 'createdAt',
        Cell: ({ value }) => {
            return (<>
                <span>{format(new Date(value), 'dd-MM-yyyy')}</span><br/>
                <span>{format(new Date(value), 'HH:mm:ss')}</span>
            </>)
        }
    },
    {
        Header: 'IP Address',
        accessor: 'ipAddress',
    },
    {
        Header: 'Last Login',
        accessor: 'lastLogin',
        Cell: ({ value }) => {
            return (<>
                {value === null || value === undefined ? '-' : 
                    <>
                        <span>{format(new Date(value), 'dd-MM-yyyy')}</span><br/>
                        <span>{format(new Date(value), 'HH:mm:ss')}</span>
                    </>
                }
            </>)
        }
    },
    {
        Header: 'Action ',
        Cell: ({ value, row }) => {
            const [show, setShow] = useState('none');
            return (<>
                <div className='dropdown text-right'>
                    <svg onClick={() => show === 'none'? setShow('block'): setShow('none')} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#b9b9b9" className="bi bi-three-dots-vertical" viewBox="0 0 16 16">
                        <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"></path>
                    </svg>
                    <div style={{display: show}} className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                        <Link to={`/publisher/detail/${row.values.id}`} className="dropdown-item">
                            <i className="ti-user mr-2"></i> Detail
                        </Link>
                        <CheckPermission permission={UPDATE_PUBLISHER}>  
                            <Link to={`/publisher/add/${row.values.id}`} className="dropdown-item">
                                <i className="ti-user mr-2"></i> Edit
                            </Link>
                        </CheckPermission>
                        {/* <div className="dropdown-divider"></div>
                        <a href="#" className="dropdown-item">
                            <i className="ti-user mr-2"></i> Statistics
                        </a>         
                        <a href="#" className="dropdown-item">
                            <i className="ti-settings menu-icon mr-2"></i> Conversions
                        </a>          
                        <a href="#" className="dropdown-item">
                            <i className="ti-power-off mr-2"></i> Clicks
                        </a>           */}
                    </div>
                </div>
            </>)
        }
    }
];


export const personalDetailInitialValues = {
    email: '',
    companyName: '',
    contactPerson: '',
    password: '',
    confirmPassword: '',
    managerId: '',
    status: '',
    street: '',
    city: '',
    country: '',
    zipcode: '',
    tel: '',
    skype: ''    
};

export const postbackInitialValues = {
    postbackType: '',
    postbackLevel: '',
    postbackConversionStatus: '',
    postback: '',
    postbackStatus: ''
};


export const paymentInitialValues = {
    paymentMethod: '',
    beneficiaryName: '',
    bankName: '',
    routingABASwiftNumber: '',
    accountNumber: ''
};

export const postbackValidationSchema = Yup.object({   
       
    postbackType: Yup.string()        
         .required('Please select postback type'),     
    postbackLevel: Yup.string()        
         .required('Please select postback level'),
    postbackConversionStatus: Yup.string()        
         .required('Please select conversion status'),
    postback: Yup.string()        
         .required('Please enter postback'),  
    postbackStatus: Yup.string()        
         .required('Please select status'),           
});

export const paymentValidationSchema = Yup.object({   
       
    paymentMethod: Yup.string()        
         .required('Please select Payment Method'),     
    beneficiaryName: Yup.string()        
         .required('Please enter Beneficiary Name'),
    bankName: Yup.string()        
         .required('Please enter Bank Name'),
     routingABASwiftNumber: Yup.string()        
         .required('Please enter Routing / ABA / Swift Number'),  
     accountNumber: Yup.string()        
         .required('Please enter Account Number'),           
});