import React, { useState } from 'react';
import { Field, ErrorMessage, useFormik } from 'formik';
import { useSelector, useDispatch } from 'react-redux';

import CategoryPopup from './CategoryPopup';
import VerticalPopup from './VerticalPopup';
import Checkbox from '../../../../components/Form/Checkbox';
import Radio from '../../../../components/Form/Radio';
import SelectComponent from '../../../../components/Form/SelectComponent';
import MultiSelectComponent from '../../../../components/Form/MultiSelectComponent';
import Datepicker from '../../../../components/Form/Datepicker';
import { showModal } from '../../../../redux/reducers/ui/modalSlice';

import { StatusOptions, PrivacyOptions } from '../../campaignConfig';
import TextError from '../../../../components/Form/TextError';

const BasicDetail = ({
  values,
  setFieldValue,
  errors,
  setFieldTouched,
  touched,
}) => {
  const openCategoryModal = () => {
    setShowCategoryModal(true);
    setShowVerticalModal(false);
    dispatch(showModal());
  };

  const openVerticalModal = () => {
    setShowCategoryModal(false);
    setShowVerticalModal(true);
    dispatch(showModal());
  };

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showVerticalModal, setShowVerticalModal] = useState(false);
  const advertisers = useSelector(
    (state) => state.advertiser.dropdownAdvertisers
  );
  const categories = useSelector((state) => state.campaign.categories);
  const verticals = useSelector((state) => state.campaign.verticals);
  const dispatch = useDispatch();
  const formik = useFormik()

  return (
    <div className="tab-pane fade rounded show active px-4">
      <h4 className="mb-4"> Details </h4>
      <div className="row m-0">
        <div className="col-md-12 mb-2">
          <label className="fancy d-block">
            Choose an Objective<span className="redstar">*</span>
          </label>
          <Radio label="Conversions" name="objective" value="CONVERSION" />
          <Radio label="Sale" name="objective" value="SALE" />
          <Radio label="App Installs" name="objective" value="APP_INSTALL" />
          <Radio label="Leads" name="objective" value="LEAD" />
          <Radio label="Impressions" name="objective" value="IMPRESSION" />
          <Radio label="Clicks" name="objective" value="CLICK" />
          <br/>
          <ErrorMessage name="objective" component={TextError} />
        </div>
        <div className="col-md-12 mb-2">
          <label className="fancy">
            Advertiser<span className="redstar">*</span>
          </label>
          <SelectComponent
            options={advertisers}
            name="advertiserId"
            value={values.advertiserId}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.advertiserId}
            touched={touched.advertiserId}
          />
          <p className="m-0 help">
            Select the advertiser from which you have received this campaign
          </p>
        </div>
        <div className="col-md-12 mb-2">
          <label className="fancy">
            Title<span className="redstar">*</span>
          </label>
          <Field type="text" className="form-control" name="title" />
          <ErrorMessage name="title" component={TextError} />

          <p className="m-0 help">Here you have to enter the campaign name</p>
        </div>

        <div className="col-md-12 mb-2">
          <label className="fancy">Description (Optional)</label>
          <Field name="description" as="textarea" className="form-control" />
          <p className="m-0 help">
            You can enter the offer description provided by the advertiser
          </p>
        </div>

        <div className="col-md-12 mb-2">
          <label className="fancy">KPI Description (Optional)</label>
          <Field
            name="kpiDescription"
            as="textarea"
            className="form-control"
            helper-text=""
          />
          <p className="m-0 help">
            You can enter the KPI provided by the advertiser
          </p>
        </div>
        <div className="col-md-12 mb-2">
          <label className="fancy d-block">Traffic sources</label>
          <Checkbox
            label="Web sites"
            name="trafficSourceList"
            value="Web sites"
          />
          <Checkbox
            label="Doorways"
            name="trafficSourceList"
            value="Doorways"
          />
          <Checkbox
            label="Context AD"
            name="trafficSourceList"
            value="Context AD"
          />
          <Checkbox
            label="Brand Context AD"
            name="trafficSourceList"
            value="Brand Context AD"
          />
          <Checkbox
            label="Teaser/banner AD"
            name="trafficSourceList"
            value="Teaser/banner AD"
          />
          <Checkbox
            label="Emailing"
            name="trafficSourceList"
            value="Emailing"
          />
          <Checkbox
            label="Mobile traffic"
            name="trafficSourceList"
            value="Mobile traffic"
          />
          <Checkbox
            label="ClickUnder/PopUnder"
            name="trafficSourceList"
            value="ClickUnder/PopUnder"
          />
          <Checkbox
            label="Rebrokering"
            name="trafficSourceList"
            value="Rebrokering"
          />
          <Checkbox
            label="Incent traffic"
            name="trafficSourceList"
            value="Incent traffic"
          />
          <Checkbox
            label="Google Ads"
            name="trafficSourceList"
            value="Google Ads"
          />
          <Checkbox label="SMSs" name="trafficSourceList" value="SMS" />
        </div>
        <div className="col-md-12 mb-2">
          <label className="fancy">
            Status<span className="redstar">*</span>
          </label>
          <SelectComponent
            options={StatusOptions}
            name="status"
            value={values.status}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.status}
            touched={touched.status}
          />
          <ul className="form-help">
            <li>Active: active campaign can be run</li>
            <li>Pause: stop the campaign</li>
            <li>Disabled: disabled not visible to publisher</li>
          </ul>
        </div>
        <div className="col-md-12 mb-2">
          <label className="fancy">
            Privacy<span className="redstar">*</span>
          </label>
          <SelectComponent
            options={PrivacyOptions}
            name="privacy"
            value={values.privacy}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.privacy}
            touched={touched.privacy}
          />
          <ul className="form-help">
            <li>Public: all affiliates can see the offer and promote it. </li>
            <li>
              Requires Approval: affiliates must send a request and receive
              approval to promote the offer.
            </li>
            <li>
              Private: no affiliates will see the offer, the manager can share
              it with certain affiliates.
            </li>
          </ul>
        </div>
        <div className="col-md-12 mb-2">
          <Datepicker
            name="expiryDate"
            title="Expiry Date"
            value={values.expiryDate}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.expiryDate}
            touched={touched.expiryDate}
          />
        </div>

        <div className="col-md-12 mb-2">
          <label className="fancy">Category</label>

          <div className="addFieldWrapper">
            <div className="selectFiledContainer">
              <MultiSelectComponent
                options={categories}
                name="categoryList"
                value={values.categoryList}
                onChange={setFieldValue}
                onBlur={setFieldTouched}
                error={errors.categoryList}
                touched={touched.categoryList}
              />
            </div>
            <div className="addFiledContainer">
              <span onClick={() => openCategoryModal()}>
                <i className="las la-plus"></i>
              </span>
              {showCategoryModal && (
                <CategoryPopup
                  values={values.categoryList}
                  setValues={setFieldValue}
                />
              )}
            </div>
          </div>
        </div>
        <div className="col-md-12 mb-2">
          <label className="fancy d-block">Vertical</label>
          <div className="addFieldWrapper">
            <div className="selectFiledContainer">
              <MultiSelectComponent
                options={verticals}
                name="verticalList"
                value={values.verticalList}
                onChange={setFieldValue}
                onBlur={setFieldTouched}
                error={errors.verticalList}
                touched={touched.verticalList}
              />
            </div>
            <div className="addFiledContainer">
              <span onClick={() => openVerticalModal()}>
                <i className="las la-plus"></i>
              </span>
              {showVerticalModal && (
                <VerticalPopup
                  values={values.verticalList}
                  setValues={setFieldValue}
                />
              )}
            </div>
          </div>
        </div>
        <div className="col-6 mb-2">
          <label className="fancy mb-2 d-block">Incentive</label>
          <div className="form-check form-check-inline">
            <Field
              type="checkbox"
              name="incentiveList"
              id="IncentCheckbox"
              value="Incent"
            />
            <label
              className="form-check-label fancy ml-2"
              htmlFor="IncentCheckbox"
            >
              Incent
            </label>
          </div>
          <div className="form-check form-check-inline">
            <Field
              type="checkbox"
              name="incentiveList"
              id="NonIncentCheckbox"
              value="Non-Incent"
            />
            <label
              className="form-check-label fancy ml-2"
              htmlFor="NonIncentCheckbox"
            >
              Non-Incent
            </label>
          </div>
        </div>
        <div className="col-6 mb-2">
          <label className="fancy d-block mt-2">Is Featured Campaign</label>
          <div className="form-check form-check-inline">
            <Field type="checkbox" name="isFeatured" />
            <label className="form-check-label fancy ml-2" htmlFor="isFeatured">
              Yes
            </label>
          </div>
        </div>
        <div className="col-md-12 mb-2">
          <label className="fancy">Note</label>
          <Field name="notes" as="textarea" className="form-control" />
          <p className="m-0 help mt-2">
            This note will not be displayed to Advertiser and Publisher
          </p>
        </div>
      </div>
    </div>
  );
};

export default BasicDetail;
