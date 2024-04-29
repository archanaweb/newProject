import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import DropdownSelectComponent from '../../../../components/Form/DropdownSelectComponent';
import { BASE_CLICK_URL } from '../../../../constants/constants';
import CopyToClip from '../../../../components/Form/CopyToClipboard';

const TrackingLink = ({ campaignDetail }) => {
  const clickUrl = `${BASE_CLICK_URL}/clicks`;
  const [selectedPublisher, setSelectedPublisher] = useState('');
  const [link, setLink] = useState(clickUrl);
  const publishers = useSelector((state) => state.publisher.dropdownPublishers);

  const [showAddClickId, setShowAddClickId] = useState(false);
  const [affClickId, setAffClickId] = useState('');
  const [affiliateId, setAffiliateId] = useState('');

  const [showAddSubId, setShowAddSubId] = useState(false);
  const [subId1, setSubId1] = useState('');
  const [subId2, setSubId2] = useState('');

  const [showAddMobileId, setShowAddMobileId] = useState(false);
  const [idfa, setIdfa] = useState('');
  const [gaid, setGaid] = useState('');

  const [showAddSourceId, setShowAddSourceId] = useState(false);
  const [sourceId, setSourceId] = useState('');

  useEffect(() => {
    let queryString = '';
    if (!showAddClickId) {
      setAffClickId('');
      setAffiliateId('');
    }
    if (!showAddSubId) {
      setSubId1('');
      setSubId2('');
    }
    if (!showAddMobileId) {
      setIdfa('');
      setGaid('');
    }
    if (!showAddSourceId) {
      setSourceId('');
    }
    if (selectedPublisher !== '') {
      queryString += `&p=${selectedPublisher}`;
    }
    if (affClickId !== '') {
      queryString += `&aff_click_id=${affClickId}`;
    }
    if (affiliateId !== '') {
      queryString += `&aff_id=${affiliateId}`;
    }
    if (subId1 !== '') {
      queryString += `&sub_id1=${subId1}`;
    }
    if (subId2 !== '') {
      queryString += `&sub_id2=${subId2}`;
    }
    if (idfa !== '') {
      queryString += `&idfa=${idfa}`;
    }
    if (gaid !== '') {
      queryString += `&gaid=${gaid}`;
    }
    if (sourceId !== '') {
      queryString += `&source_id=${sourceId}`;
    }
    if (campaignDetail.id) {
      setLink(`${clickUrl}?o=${campaignDetail.id}${queryString}`);
    } else {
      setLink(clickUrl);
    }
  }, [
    selectedPublisher,
    showAddClickId,
    affClickId,
    affiliateId,
    showAddSubId,
    subId1,
    subId2,
    showAddMobileId,
    idfa,
    gaid,
    showAddSourceId,
    sourceId,
  ]);

  return (
    <div className="card DetailCard equalHeight-1 bg-shadow mb-2 list">
      <div className="card-header bg-white height-92">
        <h4 className="card-title m-0 mb-2">Tracking Link</h4>
        <p className="postbackDesc">
          The link that Publisher can use to promote the offer. Select the
          publisher below and his personal link will be generated.
        </p>
      </div>

      <div className="card-body pt-2">
        <div className="row mt-2">
          <div className="col-md-12 mb-2">
            <DropdownSelectComponent
              options={publishers}
              value={selectedPublisher}
              onChange={setSelectedPublisher}
            />
          </div>

          <div className="col-md-12">
            <label className="fancy">Generated Pixel</label>
            <div className="GeneratedUrl">
              <p className="actionCopy m-0 flow-root">
                <span id="postback_url" className="actionId float-left">
                  {link}
                  <CopyToClip text={link} />
                </span>
              </p>
            </div>
            <div className="row mb-1">
              <div className="col-md-4">
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="AddAffliateId"
                    value={showAddClickId}
                    onClick={() => setShowAddClickId(!showAddClickId)}
                  />
                  <label
                    className="form-check-label fancy"
                    htmlFor="AddAffliateId"
                  >
                    Add Click ID
                  </label>
                </div>
              </div>

              <div className="col-md-4">
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="AddSubId"
                    value={showAddSubId}
                    onClick={() => setShowAddSubId(!showAddSubId)}
                  />
                  <label className="form-check-label fancy" htmlFor="AddSubId">
                    Add Sub ID
                  </label>
                </div>
              </div>

              <div className="col-md-4">
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="AddMobileId"
                    value={showAddMobileId}
                    onClick={() => setShowAddMobileId(!showAddMobileId)}
                  />
                  <label
                    className="form-check-label fancy"
                    htmlFor="AddMobileId"
                  >
                    Add Mobile ID
                  </label>
                </div>
              </div>

              <div className="col-md-4">
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="AddSourceId"
                    value={showAddSourceId}
                    onClick={() => setShowAddSourceId(!showAddSourceId)}
                  />
                  <label
                    className="form-check-label fancy"
                    htmlFor="AddSourceId"
                  >
                    Add Source ID
                  </label>
                </div>
              </div>

              {/* <div className="col-md-4">
                                <div className="form-check form-check-inline">
                                <input className="form-check-input" type="checkbox" id="AddLandingPage" value="4" />
                                <label className="form-check-label fancy" htmlFor="AddLandingPage">Add Landing Page</label>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="form-check form-check-inline">
                                <input className="form-check-input" type="checkbox" id="AddDeepLink" value="4" />
                                <label className="form-check-label fancy" htmlFor="AddDeepLink">Add Deep Link</label>
                                </div>
                            </div> */}
            </div>
            {showAddClickId ? (
              <div className="row mb-1">
                <div className="col-md-6">
                  <div className="mb-1">
                    <label className="fancy mb-1">Publisher Click ID</label>
                    <input
                      className="form-control"
                      type="text"
                      name="aff_click_id"
                      value={affClickId}
                      onChange={(e) => setAffClickId(e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-1">
                    <label className="fancy mb-1">Publisher ID</label>
                    <input
                      className="form-control"
                      type="text"
                      name="affiliate_id"
                      value={affiliateId}
                      onChange={(e) => setAffiliateId(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ) : null}
            {showAddSubId ? (
              <div className="row mb-1">
                <div className="col-md-6">
                  <div className="mb-1">
                    <label className="fancy mb-1">Sub ID 1</label>
                    <input
                      className="form-control"
                      type="text"
                      name="subId1"
                      value={subId1}
                      onChange={(e) => setSubId1(e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-1">
                    <label className="fancy mb-1">Sub ID 2</label>
                    <input
                      className="form-control"
                      type="text"
                      name="subId2"
                      value={subId2}
                      onChange={(e) => setSubId2(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ) : null}
            {showAddMobileId ? (
              <div className="row mb-1">
                <div className="col-md-6">
                  <div className="mb-1">
                    <label className="fancy mb-1">IDFA</label>
                    <input
                      className="form-control"
                      type="text"
                      name="idfa"
                      value={idfa}
                      onChange={(e) => setIdfa(e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-1">
                    <label className="fancy mb-1">GAID</label>
                    <input
                      className="form-control"
                      type="text"
                      name="gaid"
                      value={gaid}
                      onChange={(e) => setGaid(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ) : null}
            {showAddSourceId ? (
              <div className="row mb-1">
                <div className="col-md-12">
                  <div className="mb-1">
                    <label className="fancy mb-1">Source ID</label>
                    <input
                      className="form-control"
                      type="text"
                      name="sourceId"
                      value={sourceId}
                      onChange={(e) => setSourceId(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackingLink;
