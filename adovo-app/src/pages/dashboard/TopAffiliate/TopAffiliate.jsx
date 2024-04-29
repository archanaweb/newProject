import { useSelector, useDispatch } from 'react-redux';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import usePublisher from '../../../hooks/usePublisher';

import { AffiliateBox } from './TopAffiliateStyle';
import { fetchPublisher } from '../../../redux/reducers/publisher/publisherSlice';
const affiliate = ['Top Affiliate', 'Saab', 'Mercedes', 'Audi'];

const TopAffiliate = () => {
  const data = useSelector((state) => state.publisher.publisher);
  const dispatch = useDispatch();
  const getPublisher = usePublisher();

  useEffect(() => {
    dispatch(
      fetchPublisher({
        pageSize: 10,
        pageIndex: 0,
        statusFilterValue: '',
        countryFilterValue: '',
        managerFilterValue: '',
      })
    );
  }, [dispatch]);

  return (
    <AffiliateBox className="col-lg-4 pl-0">
      <div className="card equalHeight-1 bg-shadow mb-14 topAffiliate affiliate-info">
        <div className="card-body p-0">
          <h5 className="card-title my-2 py-2 px-3">
            <span>Top Affiliate</span>
            <select className="filterSelect">
              {affiliate.map((affi) => {
                return (
                  <option value="" key={affi}>
                    {affi}
                  </option>
                );
              })}
            </select>
          </h5>

          <div className="fancyScroll maxHeight265">
            <div className="table-responsive">
              <table className="table table-borderless table-centered table-nowrap">
                <tbody>
                  <tr>
                    <td style={{ width: '20px' }}>
                      <img
                        src="https://themesbrand.com/minible/layouts/assets/images/users/avatar-8.jpg"
                        className="avatar-xs rounded-circle "
                        alt="..."
                      />
                    </td>
                    <td>
                      <h6 className="font-size-15 mb-1 fw-normal">Marie Kim</h6>
                      <p className="text-muted font-size-13 mb-0">
                        <i className="las la-map-marker-alt"></i> Montana
                      </p>
                    </td>
                    <td>
                      <span className="badge bg-soft-success font-size-12">
                        Success
                      </span>
                    </td>
                    <td className="text-muted fw-semibold text-end">
                      <i
                        className="icon-xs icon me-2 text-success"
                        data-feather="trending-up"
                      ></i>
                      $250.00
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AffiliateBox>
  );
};

export default TopAffiliate;
