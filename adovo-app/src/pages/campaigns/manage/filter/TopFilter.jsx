import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import countries from '../../../../services/country';

import {
  setStatusFilterValue,
  setCountryFilterValue,
  setAdvertiserFilterValue,
  setVisibilityFilterValue,
} from '../../../../redux/reducers/campaign/campaignSlice';
import CheckPermission from '../../../../components/UI/CheckPermission';
import { CREATE_CAMPAIGN } from '../../../../constants/permission';
import { Link } from 'react-router-dom';
import StaticList from '../../../../components/SearchFilterDropdown/StaticList';
import ActionFilter from './ActionFilter';
import SearchList from '../../../../components/SearchFilterDropdown/SearchList';
import { VisibilityOptions } from '../../campaignConfig';

const statusOptions = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'DISABLED', label: 'Disabled' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'BANNED', label: 'Banned' },
];

const TopFilter = ({ openModal, setOpenModal }) => {
  const dropdownRef = useRef(null);
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [showStatusBox, setShowStatusBox] = useState(false);
  const [showVisibilityBox, setShowVisibilityBox] = useState(false);
  const advertisers = useSelector(
    (state) => state.advertiser.dropdownAdvertisers
  );
  const statusFilterValue = useSelector(
    (state) => state.campaign.statusFilterValue
  );
  const countryFilterValue = useSelector(
    (state) => state.campaign.countryFilterValue
  );
  const advertiserFilterValue = useSelector(
    (state) => state.campaign.advertiserFilterValue
  );
  const visibilityFilterValue = useSelector(
    (state) => state.campaign.visibilityFilterValue
  );
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userDetail.dropdownUsers);
  const handleOutsideClick = (e) => {
    console.log('click outside');
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      console.log('click again outside');
      setShowSearchBox(false);
      setShowStatusBox(false);
      setShowVisibilityBox(false)
    }
  };
  useEffect(() => {
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  return (
    <div className="topFilter">
      <ActionFilter />
      {/* <div className="row align-items-center m-0">
        <div className="col-lg-9 col-sm-12">
          <div className="row align-items-center">
            <select
              name="pub_status"
              value={statusFilterValue}
              onChange={(e) =>
                dispatch(setStatusFilterValue({ status: e.target.value }))
              }
              className="form-control selectConrol"
            >
              <option value="">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="PAUSED">Paused</option>
              <option value="DISABLED">Disabled</option>
            </select>

            <select
              name="pub_status"
              value={advertiserFilterValue}
              onChange={(e) =>
                dispatch(
                  setAdvertiserFilterValue({ advertiser: e.target.value })
                )
              }
              className="form-control selectConrol"
            >
              <option value="">All Advertiser</option>
              {advertisers &&
                advertisers.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
            </select>

            <select
              name="pub_status"
              value={countryFilterValue}
              onChange={(e) =>
                dispatch(setCountryFilterValue({ country: e.target.value }))
              }
              className="form-control selectConrol"
            >
              <option value="">All Country</option>
              {countries.map((country) => (
                <option key={country.key} value={country.key}>
                  {country.label}
                </option>
              ))}
            </select>

            <select
              name="pub_status"
              value={visibilityFilterValue}
              onChange={(e) =>
                dispatch(
                  setVisibilityFilterValue({ visibilty: e.target.value })
                )
              }
              className="form-control selectConrol"
            >
              <option value="">All Visibility</option>
              <option value="PUBLIC">Public</option>
              <option value="PRIVATE">Private</option>
              <option value="REQUIRED_APPROVAL">Required Approval</option>
            </select>
          </div>
        </div>
      </div> */}

      <div className="row">
        <div className="col-lg-5">
          <div className="d-flex justify-content-start align-items-center gap-2">
            <CheckPermission permission={CREATE_CAMPAIGN}>
                <Link to='/wizardCampaign/add' className="btnaddPublisher btn-link mr-2 add_btn">
                <i className="fa-solid fa-user-plus font-size-10"></i> Add Offer
                </Link>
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
                <span>Advertiser All </span>
                {advertiserFilterValue.length === 0 ? (
                  <i className="fa-regular fa-user"></i>
                ) : (
                  <span>{advertiserFilterValue.length}</span>
                )}
              </button>
              {showSearchBox && (
                <div ref={dropdownRef}>
                  <SearchList
                    title="Advertiser"
                    options={users}
                    action={setAdvertiserFilterValue}
                    actionPayloadKey="advertiser"
                    close={setShowSearchBox}
                    selectedOptions={advertiserFilterValue}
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
            <div className="managerSearch relative">
              <button
                onClick={() => setShowVisibilityBox(!showVisibilityBox)}
                className="search_btn"
              >
                {' '}
                <span>Visibility</span>
                {statusFilterValue.length === 0 ? (
                  <i className="fa-regular fa-user"></i>
                ) : (
                  <span>{statusFilterValue.length}</span>
                )}
              </button>
              {showVisibilityBox && (
                <div ref={dropdownRef}>
                  <StaticList
                    title="Visibility"
                    options={VisibilityOptions}
                    action={setStatusFilterValue}
                    actionPayloadKey="privacy"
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
