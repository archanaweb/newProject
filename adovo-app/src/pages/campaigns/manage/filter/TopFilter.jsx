import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import countries from '../../../../services/country';

import {
  setStatusFilterValue,
  setCountryFilterValue,
  setAdvertiserFilterValue,
  setVisibilityFilterValue,
} from '../../../../redux/reducers/campaign/campaignSlice';

const TopFilter = () => {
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

  return (
    <div className="topFilter pt-3">
      <div className="row align-items-center m-0">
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

        {/* <div className="col-lg-3 col-sm-12 text-right p-0">
                    <form method="get" className="ClickForm" action="#">
                        <input type="search" name="OfferStr" placeholder="Search Company Email or Id" value="" />
                        <button type="submit"><i className="las la-search"></i></button>
                    </form>
                </div> */}
      </div>
    </div>
  );
};

export default TopFilter;
