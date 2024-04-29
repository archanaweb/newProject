import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchConversions } from '../../../redux/reducers/conversion/conversions-slice';

import { LatestConversionBox } from './LatestConversionStyle';

import useAdvertiser from '../../../hooks/useAdvertiser';
import usePublisher from '../../../hooks/usePublisher';
import useCampaign from '../../../hooks/useCampaign';

const LatestConversion = () => {
  const data = useSelector((state) => state.conversion.conversions);
  console.log(data);
  const dispatch = useDispatch();
  const getPublisher = usePublisher();
  const getAdvertiser = useAdvertiser();
  const getCampaign = useCampaign();

  const options = ['Campaign', 'Advertiser', 'Publisher', 'IP', 'Status'];

  useEffect(() => {
    dispatch(
      fetchConversions({
        pageSize: 10,
        pageIndex: 0,
        statusFilterValue: 'APPROVED',
        campaignFilterValue: '',
        goalFilterValue: '',
        publisherFilterValue: '',
        advertiserFilterValue: '',
        managerFilterValue: '',
      })
    );
  }, [dispatch]);

  return (
    <LatestConversionBox className="col-lg-12 p-0">
      <div className="card equalHeight-1 bg-shadow mb-14 topAffiliate">
        <div className="card-body p-0">
          <h5 className="card-title my-2 py-2 px-3">Latest Conversion</h5>

          <div className="fancyScroll maxHeight265">
            <div className="table-responsive">
              <table className="table table-borderless table-centered table-nowrap">
                <thead>
                  <tr>
                    {options.map((e) => {
                      return <th key={e}>{e}</th>;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {data.map((item) => {
                    return (
                      <tr key={item.id}>
                        <td>
                          <Link
                            className="link-text"
                            to={`/campaign/detail/${item.id}`}
                          >
                            {getCampaign(item.campaignId)}
                          </Link>
                        </td>
                        <td>
                          <Link
                            className="link-text"
                            to={`/advertiser/detail/${item.advertiserId}`}
                          >
                            {getAdvertiser(item.advertiserId)}
                          </Link>
                        </td>
                        <td>
                          <Link
                            className="link-text"
                            to={`/publisher/detail/${item.publisherId}`}
                          >
                            {getPublisher(item.publisherId)}
                          </Link>
                        </td>
                        <td className="">{item.ip}</td>
                        <td className="">
                          <span className="text-success">{item.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </LatestConversionBox>
  );
};

export default LatestConversion;
