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

import { StatusOptions, PrivacyOptions, VisibilityOptions } from '../../campaignConfig';
import TextError from '../../../../components/Form/TextError';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import TimePicker from '@ashwinthomas/react-time-picker-dropdown';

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
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [timeValue, setTimeValue] = useState('00:00:00');
  const [editor, setEditor] = useState('desc');
  const [showVerticalModal, setShowVerticalModal] = useState(false);
  const advertisers = useSelector(
    (state) => state.advertiser.dropdownAdvertisers
  );
  // const managers = useSelector(
  //   (state) => state.manager.dropdownAdvertisers
  // );
  const categories = useSelector((state) => state.campaign.categories);
  const verticals = useSelector((state) => state.campaign.verticals);
  const dispatch = useDispatch();

  const handleTimeChange = (value)=> {
    setTimeValue(value)
  }

  return (
    <div className="tab-pane fade rounded show active">
      <h4 className="mb-3 h3 form-heading"> Details </h4>
      <div className="row m-0">
      <div className="d-flex justify-content-between align-items-start gap-4 mb-3">
        {/* <div className="form-group">
          <label>Offer icon</label>
        <label className="fancy fileUpload">
          <span>Upload offer image</span>
            <Field type="file" name="image" id="image" className="form-control" />
          </label>
          
            <ErrorMessage name="name" component={TextError} />
          </div> */}
          <div className="form-group">
          <label className="fancy">
               Title<span className="redstar">*</span>
            </label>
            <Field type="text" className="form-control" name="title" />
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
          {/* <p className="m-0 help">
            Select the advertiser from which you have received this campaign
          </p> */}
        </div>
        </div>
    <div className='d-flex justify-content-between align-items-center gap-4 mb-3'>
        <div className="form-group">
          <label className="fancy">
            Manager<span className="redstar">*</span>
          </label>
          <SelectComponent
            options={advertisers}
            name="managerId"
            value={values.managerId}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.managerId}
            touched={touched.managerId}
          />
          {/* <p className="m-0 help">
            Select the advertiser from which you have received this campaign
          </p> */}
        </div>
        </div>
      <div className='mb-3'>
        <div className="form-group">
        <label className="fancy">
            External Offer Id
            </label>
            <Field type="text" className="form-control" name="externalOfferId" />
            <ErrorMessage name="name" component={TextError} />
          </div>
          </div>
        <div className="col-md-12 mb-3">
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
      
        <div className="col-md-12 mb-3 mt-2">
          <label className="fancy tab mb-3">
              <span onClick={()=> setEditor('desc')} className={editor === 'desc' ? 'editorActive' : ''}>Description</span>
              <span onClick={()=> setEditor('privateNote')} className={editor === 'privateNote' ? 'editorActive' : ''}>Private Note</span>
              <span onClick={()=> setEditor('offerTerms')} className={editor === 'offerTerms' ? 'editorActive' : ''}>Offer Terms</span>
          </label>
          {/* <Field name="description" as="textarea" className="form-control" /> */}
                {editor === 'desc' && <CKEditor
                            editor={ ClassicEditor }
                            data="<p>Write description here...</p>"
                            onReady={ editor => {
                                // You can store the "editor" and use when it is needed.
                                console.log( 'Editor is ready to use!', editor );
                            } }
                            onChange={(event, editor) => {
                              const data = editor.getData();
                              const evnt = {
                                  target : {
                                      name : 'description',
                                      value : values.description
                                  }};
                              }}
                        />}
                {editor === 'privateNote' && <CKEditor
                            editor={ ClassicEditor }
                            data="<p>Write privateNote here...</p>"
                            onReady={ editor => {
                                // You can store the "editor" and use when it is needed.
                                console.log( 'Editor is ready to use!', editor );
                            } }
                            onChange={(event, editor) => {
                              const data = editor.getData();
                              const evnt = {
                                  target : {
                                      name : 'privateNotes',
                                      value : values.privateNotes
                                  }};
                              }}
                        />}
                {editor === 'offerTerms' && <CKEditor
                            editor={ ClassicEditor }
                            data="<p>Write offerTerms here...</p>"
                            onReady={ editor => {
                                // You can store the "editor" and use when it is needed.
                                console.log( 'Editor is ready to use!', editor );
                            } }
                            onChange={(event, editor) => {
                              const data = editor.getData();
                              const evnt = {
                                  target : {
                                      name : 'campaignTerm',
                                      value : values.campaignTerm
                                  }};
                              }}
                        />}

        </div>

        {/* <div className="col-md-12 mb-3">
          <label className="fancy">KPI Description (Optional)</label>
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
        </div> */}
        <div className="col-md-12 mb-3">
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
        <div className="col-md-12 mb-3">
          <label className="fancy">
            Privacy<span className="redstar">*</span>
          </label>
          <SelectComponent
            options={VisibilityOptions}
            name="privacy"
            value={values.privacy}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.privacy}
            touched={touched.privacy}
          />
          {/* <ul className="form-help">
            <li>Active: active campaign can be run</li>
            <li>Pause: stop the campaign</li>
            <li>Disabled: disabled not visible to publisher</li>
          </ul> */}
        </div>
        <div className="col-md-12 mb-3">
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
        {/* <div className="col-md-12 mb-3">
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
        {/* <div className="col-md-12 mb-3">
          <Datepicker
            name="expiryDate"
            title="Expiry Date"
            value={values.expiryDate}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.expiryDate}
            touched={touched.expiryDate}
          />
        </div> */}

                  <div className="col-md-12 mb-3">
                    <div className='d-flex'>
                  <label className=" w-50 fancy d-block mb-3 text-primary">Campaign Start/End Date</label>
                  <div className="d-flex justify-content-start align-items-center gap-2 mb-3">
                  <label className=''>Daily Start/Stop</label>
                          <div className='d-flex justify-content-start align-items-center gap-1 time-enable'>
                            <span className="switch">
                              <Field id="switch-rounded" type="checkbox" name='dailyStartStop' />
                              <label for="switch-rounded"></label>
                            </span>
                          </div>
                        </div>
                        </div>
                    <div className="row"> 
                        {/* <div className="col-md-4">   
                            <div className="">
                                <label className="fancy d-block">Campaign Start/End Date</label>
                                <div className="custom-control custom-switch">
                                    <Field type="checkbox" name="isCampaignHasStartEndDate" className="custom-control-input" id="isCampaignStartEndDate" />
                                    <label className="custom-control-label" htmlFor="isCampaignStartEndDate"></label>
                                </div>                              
                            </div> 
                        </div>       
                        */}
                        <div className="col-md-3">                     
                            <Datepicker
                                name="startDate"
                                title="Start Date"
                                value={values.startDate}
                                onChange={setFieldValue}
                                onBlur={setFieldTouched}
                                error={errors.startDate}
                                touched={touched.startDate}
                               />
                        </div>
                        <div className="col-md-3">  
                            <Datepicker
                              name="endDate"
                              title="End Date"
                              value={values.endDate}
                              onChange={setFieldValue}
                              onBlur={setFieldTouched}
                              error={errors.endDate}
                              touched={touched.endDate} />                    
                        </div>
                        <div className="col-md-3">  
                        <label>Start</label>
                                <TimePicker
                                  name="startTime"
                                  defaultValue={timeValue}
                                  useTwelveHourFormat={true}
                                  onTimeChange={handleTimeChange} 
                                  showCloseIcon={false}  
                                  showClockIcon={true}   
                                  value={values.startTime}
                                  onChange={setFieldValue}
                                  onBlur={setFieldTouched}
                                  error={errors.startTime}
                                  touched={touched.startTime}  
                              />
                        </div>
                        <div className="col-md-3">  
                        <label>Stop</label>
                                <TimePicker
                                  name="stopTime"
                                  defaultValue={timeValue}
                                  useTwelveHourFormat={true}
                                  onTimeChange={handleTimeChange} 
                                  showCloseIcon={false}  
                                  showClockIcon={true}     
                                  value={values.stopTime}
                                  onChange={setFieldValue}
                                  onBlur={setFieldTouched}
                                  error={errors.stopTime}
                                  touched={touched.stopTime} 
                              />
                        </div>
                       
                    </div>
                </div>
                <div className='col-md-12 mb-3'>
                  <div className='row'>
                {/* <div className="col-md-3">
                  <label>Daily Start/Stop</label>
                          <div className='d-flex justify-content-start align-items-center gap-1 time-enable'>
                            <span className="switch">
                              <input id="switch-rounded" type="checkbox" />
                              <label for="switch-rounded"></label>
                            </span>
                          </div>
                        </div> */}
                      
                        </div>
                </div>
        </div>
      </div>
  );
};

export default BasicDetail;
