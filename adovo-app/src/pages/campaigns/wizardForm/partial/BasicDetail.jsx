import React, { useState } from 'react';
import { Field, ErrorMessage } from 'formik';
import { useSelector, useDispatch } from 'react-redux';

import CategoryPopup from './CategoryPopup';
import VerticalPopup from './VerticalPopup';
import Checkbox from '../../../../components/Form/Checkbox';
import Radio from '../../../../components/Form/Radio';
import SelectComponent from '../../../../components/Form/SelectComponent';
import MultiSelectComponent from '../../../../components/Form/MultiSelectComponent';
import Datepicker from '../../../../components/Form/Datepicker';
import { showModal } from '../../../../redux/reducers/ui/modalSlice';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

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

  return (
    <div className="tab-pane fade rounded show active px-4">
      <h4 className="mb-4 h3"> Details </h4>
      <div className="row m-0">
      <div className="d-flex justify-content-between align-items-start gap-4 mb-3">
        <div className="form-group">
          <label>Offer icon</label>
        <label className="fancy fileUpload">
        <i className="fa-solid fa-cloud-arrow-up"></i>
          <span>Upload offer image</span>
            <Field type="file" name="image" id="image" className="form-control" required />
          </label>
          
            <ErrorMessage name="name" component={TextError} />
          </div>
          <div className="form-group">
        <label className="fancy">
            Offer Name<span className="redstar">*</span>
            </label>
            <Field type="text" className="form-control" name="title" required />
            <ErrorMessage name="name" component={TextError} />
          </div>
        </div>
    <div className='d-flex justify-content-between align-items-center gap-4 mb-3'>
        <div className="form-group">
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
          <label className="fancy">Description (Optional)</label>
          {/* <Field name="description" as="textarea" className="form-control" /> */}
          <CKEditor
                    editor={ ClassicEditor }
                    data="<p>Hello from CKEditor&nbsp;5!</p>"
                    onReady={ editor => {
                        // You can store the "editor" and use when it is needed.
                        console.log( 'Editor is ready to use!', editor );
                    } }
                    onChange={ ( event ) => {
                        console.log( event );
                    } }
                    onBlur={ ( event, editor ) => {
                        console.log( 'Blur.', editor );
                    } }
                    onFocus={ ( event, editor ) => {
                        console.log( 'Focus.', editor );
                    } }
                />
          <p className="m-0 help">
            You can enter the offer description provided by the advertiser
          </p>
        </div>

        <div className="col-md-12 mb-2">
          <label className="fancy">KPI Description (Optional)</label>
          {/* <Field
            name="kpiDescription"
            as="textarea"
            className="form-control"
            helper-text=""
          /> */}
          <CKEditor
                    editor={ ClassicEditor }
                    data="<p>Hello from CKEditor&nbsp;5!</p>"
                    onReady={ editor => {
                        // You can store the "editor" and use when it is needed.
                        console.log( 'Editor is ready to use!', editor );
                    } }
                    onChange={ ( event ) => {
                        console.log( event );
                    } }
                    onBlur={ ( event, editor ) => {
                        console.log( 'Blur.', editor );
                    } }
                    onFocus={ ( event, editor ) => {
                        console.log( 'Focus.', editor );
                    } }
                />
          <p className="m-0 help">
            You can enter the KPI provided by the advertiser
          </p>
        </div>
        {/* <div className="col-md-12 mb-2">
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
        </div> */}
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
          {/* <ul className="form-help">
            <li>Active: active campaign can be run</li>
            <li>Pause: stop the campaign</li>
            <li>Disabled: disabled not visible to publisher</li>
          </ul> */}
        </div>
        {/* <div className="col-md-12 mb-2">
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
        </div> */}
      
        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
        <div className="form-group">
        <label className="fancy">
            Preview Url<span className="redstar">*</span>
            </label>
            <textarea type="text" className="form-control" name="previewurl" required />
            {/* <ErrorMessage name="previewurl" component={TextError} /> */}
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
        <div className="form-group">
        <label className="fancy">
            Tracking Link<span className="redstar">*</span>
            </label>
            <textarea type="text" className="form-control" name="trackinglink" required />
            {/* <ErrorMessage name="previewurl" component={TextError} /> */}
          </div>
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
        </div>
      </div>
  );
};

export default BasicDetail;
