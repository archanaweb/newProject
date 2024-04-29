import React from "react";
import { Field } from 'formik';
import SelectComponent from "../../../../components/Form/SelectComponent";
import MultiSelectComponent from "../../../../components/Form/MultiSelectComponent";
import Datepicker from '../../../../components/Form/Datepicker';

import { 
    ConversionFlowLanguageWiseOptions,
    RedirectTypeOptions,
    duplicateClickActionOptions,
    DevicesOptions,
    OperatingSystemOptions,
    DeepLinkOptions,
    conversionStatus
} from '../../campaignConfig';

const AdvancedSetting  = ({values, setFieldValue, errors, setFieldTouched, touched}) => {
    return (
         
        <div className="card mb-4">

            <div className="card-header mb-2">
                <h4 className="card-title m-0">
                    <span className="float-right"><i className="fa fa-angle-down"></i></span>
                    Advanced Settings
                </h4>
            </div>

            <div className="row m-0">
                <div className="col-md-6 mb-2">
                    <label className="fancy">Default Goal Name</label>
                    <Field type="text" className="form-control" name="defaultGoalName" placeholder="Default" />                      
                    <p className="m-0 help">Set a name for the default campaign goal, eg: Install</p>
                </div>

                <div className="col-md-6 mb-2">
                    <label className="fancy">Default Landing Page Name</label>
                    <Field type="text" className="form-control" name="defaultLandingPageName" placeholder="Default" />  
                    <p className="m-0 help">Set a name for the default landing page, useful when you have multiple landing pages in the campaign</p>
                </div>

                <div className="col-md-12 mb-4">
                    <label className="fancy">Logo</label>
                    <Field type="file" className="form-control custom-file" name="logo" />
                </div>

                <div className="col-md-6 mb-2">
                    <label className="fancy">App Name</label>
                    <Field type="text" className="form-control" name="appName" />
                </div>

                <div className="col-md-6 mb-2">
                    <label className="fancy">App ID</label>
                    <Field  type="text" className="form-control" name="appId" />
                </div>

                <div className="col-md-6 mb-2">
                    <label className="fancy">Conversion Flow</label>
                    <Field type="text" className="form-control" name="conversionFlow" />
                </div>

                <div className="col-md-6 mb-2">
                    <label className="fancy">Conversion Flow Language Wise</label>
                    <SelectComponent
                        options={ConversionFlowLanguageWiseOptions}
                        name="conversionFlowLanguage"
                        value={values.conversionFlowLanguage}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.conversionFlowLanguage}
                        touched={touched.conversionFlowLanguage} />                     
                </div>

                <div className="col-md-6 mb-2">
                    <label className="fancy">Unsubscribe URL</label>
                    <Field type="url" className="form-control" name="unsubscribeURL" />
                </div>

                <div className="col-md-6 mb-2">
                    <label className="fancy">Suppression URL</label>
                    <Field type="url" className="form-control" name="suppressionURL" />
                </div>                

                <div className="col-md-12 mb-2">
                    <label className="fancy">External Offer Id</label>
                    <Field type="text" className="form-control" name="externalOfferId" />
                </div> 

                <div className="col-md-12 mb-2">
                    <label className="fancy">Redirect Type</label>
                    <SelectComponent
                        options={RedirectTypeOptions}
                        name="redirectType"
                        value={values.redirectType}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.redirectType}
                        touched={touched.redirectType} />
                    
                    <p className="help mb-1">302 redirect is general (the common and usual redirect method)</p>
                    <p className="help mb-1">HTTP meta-redirect hides referrer the blank page via meta redirect</p>
                    <p className="help mb-1">JS meta-redirect - the referer is hidden via JS-redirect</p>
                    <p className="help">302 redirect with hidden referrer - your tracking domain is used instead of the traffic source (supported by not all the browsers)</p>
                </div>

                <div className="col-md-12 mb-2">
                    <label className="fancy">Unique Click Session Duration</label>
                    <Field type="text" className="form-control" name="uniqueClickSessionDuration" />
                    <p className="help">Format: 1y2m3w4d5h6i7s<br/>
                    Scales must be one from: y(year), m(month), w(week), d(day), h(hour), i(minute), s(second)</p>
                </div>

                <div className="col-md-12 mb-2">  
                    <div className="form-check">
                        <label className="fancy">
                            <Field type="checkbox" name="isDuplicateClick" className="form-check-input" />Duplicate Click Action
                        </label>
                    </div>                     
                </div>

                <div className="col-md-12 mb-2">               
                    <label className="fancy">Select Duplicate Click Action </label>
                    <SelectComponent
                        options={duplicateClickActionOptions}
                        name="duplicateClickAction"
                        value={values.duplicateClickAction}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.duplicateClickAction}
                        touched={touched.duplicateClickAction} />
                </div>

                <div className="col-md-12 mb-2">                  
                    <label className="fancy">Conversion Hold Period</label>
                    <Field type="text" className="form-control" name="conversionHoldPeriod" />
                    <p className="help m-0">The number of hours after which all conversion would be approved and eligible for payment</p>
                </div>

                <div className="col-md-12 mb-2">                    
                    <label className="fancy">Conversion Status After Hold Period</label>
                    <SelectComponent
                        options={conversionStatus}
                        name="conversionStatusAfterHoldPeriod"
                        value={values.conversionStatusAfterHoldPeriod}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.conversionStatusAfterHoldPeriod}
                        touched={touched.conversionStatusAfterHoldPeriod} />
                    <p className="help m-0">The number of hours conversion will be pending status</p>
                </div>

                <div className="col-md-12 mb-2">                      
                    <label className="fancy">Devices</label>
                    <MultiSelectComponent
                        options={DevicesOptions}
                        name="devices"
                        value={values.devices}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.devices}
                        touched={touched.devices} />
                    <p className="help m-0">Device to be used when working with smart link</p>
                </div>

                <div className="col-md-12 mb-2">            
                    <label className="fancy">Operating System</label>
                    <SelectComponent
                        options={OperatingSystemOptions}
                        name="operatingSystem"
                        value={values.operatingSystem}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.operatingSystem}
                        touched={touched.operatingSystem} />
                </div>

                <div className="col-md-12 mb-2">                   
                    <label className="fancy">Deep Link</label>
                    <SelectComponent
                        options={DeepLinkOptions}
                        name="deepLink"
                        value={values.deepLink}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.deepLink}
                        touched={touched.deepLink} />
                      
                    <p className="help">Used to Enable/Disable Deep Link option while generating tracking link.</p>
                </div>

                <div className="col-md-12 mb-2">
                    <div className="row"> 
                        <div className="col-md-4">   
                            <div className="">
                                <label className="fancy d-block">Campaign Start/End Date</label>
                                <div className="custom-control custom-switch">
                                    <Field type="checkbox" name="isCampaignHasStartEndDate" className="custom-control-input" id="isCampaignStartEndDate" />
                                    <label className="custom-control-label" htmlFor="isCampaignStartEndDate"></label>
                                </div>                              
                            </div> 
                        </div>                      
                        <div className="col-md-4">                      
                            <Datepicker
                                name="campaignStartDate"
                                title="Start Date"
                                value={values.campaignStartDate}
                                onChange={setFieldValue}
                                onBlur={setFieldTouched}
                                error={errors.campaignStartDate}
                                touched={touched.campaignStartDate} />
                        </div>
                        <div className="col-md-4">  
                            <Datepicker
                                name="campaignEndDate"
                                title="End Date"
                                value={values.campaignEndDate}
                                onChange={setFieldValue}
                                onBlur={setFieldTouched}
                                error={errors.campaignEndDate}
                                touched={touched.campaignEndDate} />                    
                        </div>
                    </div>
                </div>

                <div className="col-md-12 mb-2">                  
                    <label className="fancy d-block">Schedule Status Change</label>
                    <div className="custom-control custom-switch">
                      <Field type="checkbox" name="isCampaignHasScheduleStatus" className="custom-control-input" id="isCampaignHasScheduleStatus" />
                      <label className="custom-control-label" htmlFor="isCampaignHasScheduleStatus"></label>
                    </div>
                </div>

                <div className="col-md-12 mb-2">              
                    <label className="fancy">Status to be set</label>
                    <SelectComponent
                        options={conversionStatus}
                        name="scheduleStatusToBeSet"
                        value={values.scheduleStatusToBeSet}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.scheduleStatusToBeSet}
                        touched={touched.scheduleStatusToBeSet} />
                </div>

                <div className="col-md-12 mb-2">             
                    <Datepicker
                        name="scheduleDate"
                        title="Schedule Date"
                        value={values.scheduleDate}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.scheduleDate}
                        touched={touched.scheduleDate} /> 
                </div>

                <div className="col-md-12 mb-2">                
                    <label className="fancy d-block m-0">Publisher Email Notify Time (Manual)</label>
                    <Field type="checkbox" name="isNotifyPublisherEmail" id="isNotifyPublisherEmail"/>
                </div>

                <div className="col-md-12 mb-2">                   
                    <label className="fancy">Publisher Notify Time</label>
                    <Datepicker
                        name="notifyPublisherEmailTime"
                        title="End Date"
                        value={values.notifyPublisherEmailTime}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.notifyPublisherEmailTime}
                        touched={touched.notifyPublisherEmailTime} />
                    <p className="help">Note: If schedule notification time is not set then notification will automatically be scheduled 1 Hour before the Status Schedule Time.</p>
                </div>

            </div>

        </div>    
    );
} 

export default AdvancedSetting; 