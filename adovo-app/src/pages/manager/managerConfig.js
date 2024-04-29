import { useState } from 'react';
import { format } from 'date-fns';
import {Link} from 'react-router-dom';
import CheckPermission from '../../components/UI/CheckPermission';

import { UPDATE_USER } from '../../constants/permission';

export const columnConfig = [
    {
        Header: 'Id',
        accessor: 'id',
    },
    {
        Header: 'Name',
        accessor: 'firstName',
        Cell: ({ value, row }) => {
            return (<>
                <Link className="link-text" to={`/manager/detail/${row.values.id}`}>{`#${row.values.id} ${value} ${row.values.lastName}`}</Link>
            </>)
        }
    },
    {
        Header: 'Last Name',
        accessor: 'lastName',
    },
    {
        Header: 'Status',
        accessor: 'status',
    },
    {
        Header: 'Email id',
        accessor: 'email',
    },
    {
        Header: 'Role',
        accessor: 'roles',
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
        Header: 'Last Login',
        accessor: 'lastLogin',
        Cell: ({ value }) => {
            return (<> {value?
                <>
                    <span>{format(new Date(value), 'dd-MM-yyyy')}</span><br/>
                    <span>{format(new Date(value), 'HH:mm:ss')}</span>
                </>
             : null} 
            </>)
        }
    },
    {
        Header: ' ',
        Cell: ({ value,row }) => {
            const [show, setShow] = useState('none');
            return (<>
                <div className='dropdown text-right'>
                    <svg onClick={() => show === 'none'? setShow('block'): setShow('none')} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#b9b9b9" className="bi bi-three-dots-vertical" viewBox="0 0 16 16">
                        <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"></path>
                    </svg>
                    <div style={{display: show}} className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
                        <Link to={`/manager/detail/${row.values.id}`} href="#" className="dropdown-item">
                            <i className="ti-user mr-2"></i> Detail
                        </Link>
                        <CheckPermission permission={UPDATE_USER}>
                            <Link to={`/manager/add/${row.values.id}`} href="#" className="dropdown-item">
                                <i className="ti-user mr-2"></i> Edit
                            </Link>
                        </CheckPermission>
                    </div>
                </div>
            </>)
        }
    }
];


export const personalDetailInitialValues = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    roles: [],
    status: ''   
}