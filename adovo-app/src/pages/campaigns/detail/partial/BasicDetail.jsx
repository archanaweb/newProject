import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

import useAdvertiser from '../../../../hooks/useAdvertiser';
import { BASE_SERVER_URL } from '../../../../constants/constants';
import axios from '../../../../services/axios';
import { notifySuccess, notifyError } from '../../../../services/notification';

const BasicDetail = ({ campaignDetail }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const getAdvertiser = useAdvertiser();
  const [pending, setPending] = useState(false);
  const duplicateOffer = () => {
    setPending(true);
    axios({
      method: 'get',
      url: `${BASE_SERVER_URL}/campaigns/${id}/duplicate`,
    })
      .then((response) => {
        setPending(false);
        notifySuccess(`Campaign duplicated successfully`);
        setTimeout(() => {
          navigate('/campaigns/manage');
        }, 100);
      })
      .catch((error) => {
        setPending(false);
        notifyError(`Error while duplicating campaign!`);
      });
  };

  return (
    <div className="card offerDetailCard equalHeight-1 bg-shadow mb-2 list">
      <div className="card-header bg-white height-92">
        <div className="row">
          <div className="col-md-12">
            <div className="row">
              <div className="col-12">
                <div className="editWrap">
                  <span className="mr-2">
                    <button
                      disabled={pending}
                      className="btn-link yellowLink"
                      onClick={duplicateOffer}
                    >
                      Dublicate Campaign
                    </button>
                  </span>
                  <span className="mr-2">
                    <Link
                      className="btn-link yellowLink"
                      to={`/campaign/add/${id}`}
                    >
                      Edit
                    </Link>
                  </span>
                  <span className="">
                    <Link className="btn-link greenLink" to="/campaign/add/">
                      New Campaign
                    </Link>
                  </span>
                </div>

                <div className="logo d-inline mr-2">
                  <img
                    className="rounded border"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/1025px-Cat03.jpg"
                    width="64"
                    height="64"
                    alt=""
                  />
                </div>
                <h4 className="card-title m-0 d-inline">
                  <span className="offerTitle">{campaignDetail.title}</span>
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card-body p-0">
        <div className="fancyScroll maxHeight265">
          <div className="table-responsive">
            <table className="table table-borderless table-centered table-nowrap">
              <tbody>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Campaign Id:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.id}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Advertiser:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      (ID: {campaignDetail.advertiserId}){' '}
                      {getAdvertiser(campaignDetail.advertiserId)}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Click Session:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.uniqueClickSessionDuration}
                    </p>
                  </td>
                </tr>
                <tr className="bdrBottom">
                  <td>
                    <p className="m-0 profile-info-name">Preview URL:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize colorPrimary">
                      {campaignDetail.previewUrl}
                    </p>
                  </td>
                </tr>

                <tr className="bdrBottom">
                  <td>
                    <p className="m-0 profile-info-name">Description:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.description}
                    </p>
                  </td>
                </tr>

                <tr className="bdrBottom">
                  <td>
                    <p className="m-0 profile-info-name">KPI Description:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.kpiDescription}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Countries:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      All countries
                    </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Source:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.trafficSources
                        ? campaignDetail.trafficSources.join(', ')
                        : ''}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Status:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      <span className="activeBadge">
                        {campaignDetail.status}
                      </span>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Privacy level:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.privacy}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Featured:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.featured ? 'Yes' : 'No'}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p className="m-0 profile-info-name">Expiry Date:</p>
                  </td>
                  <td>
                    <p className="m-0 profile-info-value text-capitalize">
                      {campaignDetail.expiryDate}
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-right author">
            <span>Created By {campaignDetail.createdBy}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BasicDetail;
