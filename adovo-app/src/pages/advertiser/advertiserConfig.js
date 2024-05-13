import { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import CheckPermission from '../../components/UI/CheckPermission';
import { UPDATE_ADVERTISER } from '../../constants/permission';
import useManager from '../../hooks/useManager';
import useCountry from '../../hooks/useCountry';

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
        return <p className="statusActive mb-0 text-center">{value}</p>;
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
    Cell: ({ value }) => {
      const getCountry = useCountry();
      return <>{`${getCountry(value)}`}</>;
    },
  },
  ,
  {
    Header: 'Registered',
    accessor: 'createdAt',
    Cell: ({ value }) => {
      return (
        <>
          <span>
            {format(new Date(value), 'dd-MM-yyyy')} || {''}
            {format(new Date(value), 'HH:mm:ss')}
          </span>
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
    Header: 'Action ',
    Cell: ({ value, row }) => {
      const [show, setShow] = useState(false);
      const dropdownRef = useRef(null);

      useEffect(() => {
        const handleClickOutside = (event) => {
          if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target)
          ) {
            setShow(false);
          }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, []);
      return (
        <>
          <div className="relative">
            <div className="dropdown text-right">
              <svg
                onClick={() => setShow(!show)}
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="#b9b9b9"
                className="bi bi-three-dots-vertical"
                viewBox="0 0 16 16"
                style={{ position: 'relative', zIndex: 10 }}
              >
                <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"></path>
              </svg>
              <div
                style={{
                  display: show ? 'block' : 'none',
                  position: 'absolute',
                  top: '-3rem',
                  right: '0',
                  zIndex: '20',
                }}
                className="dropdown-menu-lg dropdown-menu-right w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-20"
                ref={dropdownRef}
              >
                <div className="py-1" role="none">
                  <Link
                    to={`/advertiser/detail/${row.values.id}`}
                    className="dropdown-item"
                  >
                    <i className="ti-user mr-2"></i> Detail
                  </Link>
                  <CheckPermission permission={UPDATE_ADVERTISER}>
                    <Link
                      to={`/advertiser/add/${row.values.id}`}
                      className="dropdown-item"
                    >
                      <i className="ti-user mr-2"></i> Edit
                    </Link>
                  </CheckPermission>
                </div>
              </div>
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
