import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Select from 'react-select';

import countries from '../../../../services/country';
import {
  setStatusFilterValue,
  setManagerFilterValue,
} from '../../../../redux/reducers/publisher/publisherSlice';
import { CREATE_PUBLISHER } from '../../../../constants/permission';
import CheckPermission from '../../../../components/UI/CheckPermission';
import { Link } from 'react-router-dom';
import ActionFilter from './ActionFilter';
import SearchList from '../../../../components/SearchFilterDropdown/SearchList';
import StaticList from '../../../../components/SearchFilterDropdown/StaticList';
const statusOptions = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'DISABLED', label: 'Disabled' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'BANNED', label: 'Banned' },
];
const customStyles = {
  control: (provided, state) => ({
    ...provided,
    //   border: state.isFocused ? '2px solid #5e9fff' : '1px solid #ccc',
    boxShadow: state.isFocused ? '0 0 0 2px rgba(94, 159, 255, 0.3)' : 'none',
    '&:hover': {
      borderColor: '#5e9fff',
    },
    fontSize: '13px', // Custom font size
    width: '100%',
  }),
  menu: (provided, state) => ({
    ...provided,
    width: '200px',
    fontSize: '13px',
    right: 0, // Custom width for the dropdown menu
  }),
  // You can customize other parts of the component similarly
};

const TopFilter = ({ openModal, setOpenModal }) => {
  const dropdownRef = useRef(null);
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [showStatusBox, setShowStatusBox] = useState(false);
  const statusFilterValue = useSelector(
    (state) => state.publisher.statusFilterValue
  );
  const managerFilterValue = useSelector(
    (state) => state.publisher.managerFilterValue
  );
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userDetail.dropdownUsers);
  const handleOutsideClick = (e) => {
    console.log('click outside');
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      console.log('click again outside');
      setShowSearchBox(false);
      setShowStatusBox(false);
    }
  };
  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  return (
    <div className="topFilter pt-2 pb-2">
      <ActionFilter />
      {/* <div className="row align-items-center m-0">
                <div className="col-lg-12">
                    <div className="d-flex align-items-center justify-content-end">
                        <div className="col-md-4 p-0">
                            <ActionFilter />
                        </div>
                        <div className="col-md-8">
                            <div className="d-flex align-items-center justify-content-end gap-2">
                            <CheckPermission permission={CREATE_PUBLISHER}>
                                <button className="btnaddPublisher btn-link rounded text-white" onClick={()=> setOpenModal(true)}>
                                <i className="fa-solid fa-user-plus"></i> Add Publisher
                                </button>
                            </CheckPermission>
                                <Select
                                    value={statusFilterValue}
                                    onChange={(e) => dispatch(setStatusFilterValue({status: e.target.value}))}
                                    options={statusOptions}
                                    placeholder="All Status"
                                    styles={customStyles}
                                />
                                <Select
                                    value={managerFilterValue}
                                    onChange={(e) => dispatch(setManagerFilterValue({manager: e.target.value}))}
                                    options={users? users: null}
                                    placeholder="All Manager"
                                    styles={customStyles}
                                />
                                <Select
                                    value={countryFilterValue}
                                    onChange={(e) => dispatch(setCountryFilterValue({country: e.target.value}))}
                                    options={countries? countries: null}
                                    placeholder="All Country"
                                    styles={customStyles}
                                />
                            </div>
                        </div>
                    </div>                      
                </div>
            </div>    */}
      <div className="row">
        <div className="col-lg-5">
          <div className="d-flex justify-content-start align-items-center gap-2">
            <CheckPermission permission={CREATE_PUBLISHER}>
              <button
                className="btnaddPublisher btn-link rounded text-white primary_bg"
                onClick={() => setOpenModal(true)}
              >
                <i className="fa-solid fa-user-plus"></i> Add New
              </button>
            </CheckPermission>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="d-flex justify-content-end align-items-center gap-2 px-2">
            <div className="managerSearch relative">
              <button className="search_btn">
                {' '}
                <span>Import </span>
                <i className="fa-solid fa-turn-down"></i>
              </button>
              {/* {showSearchBox && <div  ref={dropdownRef}><SearchList title='Manager' options={users} dynamicValue={true}/></div>} */}
            </div>
            <div className="managerSearch relative">
              <button
                onClick={() => setShowSearchBox(!showSearchBox)}
                className="search_btn"
              >
                {' '}
                <span>Manager All </span>
                {managerFilterValue.length === 0 ? (
                  <i className="fa-regular fa-user"></i>
                ) : (
                  <span>{managerFilterValue.length}</span>
                )}
              </button>
              {showSearchBox && (
                <div ref={dropdownRef}>
                  <StaticList
                    title="Manager"
                    options={users}
                    action={setManagerFilterValue}
                    actionPayloadKey="manager"
                    close={setShowSearchBox}
                    selectedOptions={managerFilterValue}
                  />
                </div>
              )}
            </div>

            <div className="managerSearch relative">
              <button
                onClick={() => setShowStatusBox(!showStatusBox)}
                className="search_btn"
              >
                {' '}
                <span>All Status </span>
                {statusFilterValue.length === 0 ? (
                  <i className="fa-regular fa-user"></i>
                ) : (
                  <span>{statusFilterValue.length}</span>
                )}
              </button>
              {showStatusBox && (
                <div ref={dropdownRef}>
                  <StaticList
                    title="Status"
                    options={statusOptions}
                    action={setStatusFilterValue}
                    actionPayloadKey="status"
                    close={setShowStatusBox}
                    selectedOptions={statusFilterValue}
                  />
                </div>
              )}
            </div>

            <div className="searchInput">
              <input type="text" placeholder="Search..." />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopFilter;
