import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CSVLink, CSVDownload } from 'react-csv';

import countries from '../../../../services/country';
import {
  setStatusFilterValue,
  setCountryFilterValue,
  setManagerFilterValue,
} from '../../../../redux/reducers/advertiser/advertiserSlice';
import { CREATE_ADVERTISER } from '../../../../constants/permission';
import CheckPermission from '../../../../components/UI/CheckPermission';
import { Link } from 'react-router-dom';
import ActionFilter from './ActionFilter';

const TopFilter = ({ openModal, setOpenModal }) => {
  const statusFilterValue = useSelector(
    (state) => state.advertiser.statusFilterValue
  );

  const data = useSelector((state) => state.publisher.publishers);
  console.log(data);
  const countryFilterValue = useSelector(
    (state) => state.advertiser.countryFilterValue
  );
  const managerFilterValue = useSelector(
    (state) => state.advertiser.managerFilterValue
  );
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userDetail.dropdownUsers);
  useEffect(() => {
    console.log('openModal', openModal);
  }, [openModal]);

  return (
    <div className="topFilter pt-3">
      <div className="row align-items-center m-0">
        <div className="col-lg-12 ">
          <div className="row align-items-center justify-content-end">
            <div className="col-md-4 p-0">
              <ActionFilter />
            </div>
            <div className="col-md-8">
              <div className="d-flex align-items-center justify-content-end gap-2">
                <CheckPermission permission={CREATE_ADVERTISER}>
                  {/* <Link to="/publisher/add/" className="btnaddPublisher btn-link col-lg-3 rounded">
                                <i className="fa-solid fa-user-plus"></i> Add Publisher
                                </Link> */}

                  <button
                    className="btnaddPublisher btn-link col-lg-3 rounded"
                    onClick={() => setOpenModal(true)}
                  >
                    <i className="fa-solid fa-user-plus"></i> Add Advertiser
                  </button>
                </CheckPermission>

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
                  <option value="INACTIVE">Inactive</option>
                  <option value="PENDING">Pending</option>
                </select>
                <select
                  name="pub_status"
                  value={managerFilterValue}
                  onChange={(e) =>
                    dispatch(setManagerFilterValue({ manager: e.target.value }))
                  }
                  className="form-control selectConrol"
                >
                  <option value="">All Manager</option>
                  {users
                    ? users.map((item) => (
                        <option key={item.label} value={item.value}>
                          {item.label}
                        </option>
                      ))
                    : null}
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
              </div>
            </div>
          </div>
        </div>
        {/* <div className="col-lg-3 col-sm-12 text-right p-0">
                    <form method="get" className="ClickForm" action="#">
                        <input type="search" name="OfferStr" placeholder="Search Company Email or Id"/>
                        <button type="submit"><i className="las la-search"></i></button>
                    </form>
                </div> */}
      </div>
    </div>
  );
};

export default TopFilter;
