import { useState } from 'react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import CheckPermission from '../../components/UI/CheckPermission';
import { UPDATE_ADVERTISER } from '../../constants/permission';
import useManager from '../../hooks/useManager';

export const columnConfig = [
  {
    Header: 'Id',
    accessor: 'id',
  },
  {
    Header: 'Advertiser',
    accessor: 'companyName',
    Cell: ({ value, row }) => {
      return (
        <>
          <Link
            className="link-text"
            to={`/advertiser/detail/${row.values.id}`}
          >{` ${value}`}</Link>
        </>
      );
    },
  },
  {
    Header: 'Status',
    accessor: 'status',
    Cell: ({ value }) => {
      if (value === 'ACTIVE') {
        return (
          <p className="statusActive mb-0 text-center">
            <i className="fa-solid fa-circle-check"></i>

            {value}
          </p>
        );
      } else if (value === 'PENDING') {
        return (
          <p className="statusPending mb-0 text-center ">
            <i className="fas fa-pause-circle"></i>
            {value}
          </p>
        );
      } else {
        return (
          <p className="statusInactive mb-0 text-center ">
            <i className="fa-solid fa-circle-xmark"></i>

            {value}
          </p>
        );
      }
    },
  },
  {
    Header: 'Email id',
    accessor: 'email',
  },
  {
    Header: 'Manager',
    accessor: 'managerId',
    Cell: ({ value, row }) => {
      const getManager = useManager();
      return (
        <>
          <Link
            className="link-text"
            to={`/manager/detail/${value}`}
          >{`${getManager(value)}`}</Link>
        </>
      );
    },
  },
  {
    Header: 'Country',
    accessor: 'country',
  },
  {
    Header: 'Registered',
    accessor: 'createdAt',
    Cell: ({ value }) => {
      return (
        <>
          <span>{format(new Date(value), 'dd-MM-yyyy')}</span>
          <br />
          <span>{format(new Date(value), 'HH:mm:ss')}</span>
        </>
      );
    },
  },
  {
    Header: 'IP Address',
    accessor: 'ipAddress',
  },
  {
    Header: 'Last Login',
    accessor: 'lastLogin',
    Cell: ({ value }) => {
      return (
        <>
          {value === null || value === undefined ? (
            '-'
          ) : (
            <>
              <span>{format(new Date(value), 'dd-MM-yyyy')}</span>
              <br />
              <span>{format(new Date(value), 'HH:mm:ss')}</span>
            </>
          )}
        </>
      );
    },
  },
  {
    Header: 'Action',
    Cell: ({ value, row }) => {
      const [show, setShow] = useState('none');
      return (
        <>
          <div className="dropdown text-left">
            <svg
              onClick={() =>
                show === 'none' ? setShow('inline-block') : setShow('none')
              }
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="#b9b9b9"
              className="bi bi-three-dots-vertical"
              viewBox="0 0 16 16"
            >
              <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"></path>
            </svg>
            <div
              style={{ display: show }}
              className=" relative dropdown-menu dropdown-menu-lg dropdown-menu-left"
            >
              <Link
                to={`/advertiser/detail/${row.values.id}`}
                href="#"
                className="dropdown-item"
              >
                <i className="ti-user mr-2"></i> Detail
              </Link>
              <CheckPermission permission={UPDATE_ADVERTISER}>
                <Link
                  to={`/advertiser/add/${row.values.id}`}
                  href="#"
                  className="dropdown-item"
                >
                  <i className="ti-user mr-2"></i> Edit
                </Link>
              </CheckPermission>
              <div className="dropdown-divider"></div>
              {/* <a href="#" className="dropdown-item">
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
        </>
      );
    },
  },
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
  skype: '',
};
