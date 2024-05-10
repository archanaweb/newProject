import React from "react";
import { Field } from 'formik';
import SelectComponent from "../../../../components/Form/SelectComponent";

import { 
    TimezoneOptions,
    daysTimezoneOptions
} from '../../campaignConfig';

const TimeSetting  = ({values, setFieldValue, errors, setFieldTouched, touched}) => {
    return (
        
        <div className="card mb-4">

            <div className="card-header mb-1">
                <h4 className="card-title m-0">
                    <span className="float-right"><i className="fa fa-angle-down"></i></span>
                    Time Settings
                </h4>
            </div>

            <div className="card-body">
 
                <div className="row">
                    <div className="col-md-12 mb-2">                
                        <label className="fancy d-block m-0">Enable Time Targeting</label>
                        <Field type="checkbox" name="isCampaignHasTimeTargeting"/>                    
                    </div>

                    <div className="col-md-12 mb-2">
                    <label className="fancy">Timezone</label>
                        <SelectComponent
                            options={TimezoneOptions}
                            name="timeTargetingTimezone"
                            value={values.timeTargetingTimezone}
                            onChange={setFieldValue}
                            onBlur={setFieldTouched}
                            error={errors.timeTargetingTimezone}
                            touched={touched.timeTargetingTimezone} />
                    </div>

                    <div className="col-12 mb-2">                    
                        <label className="fancy">Start Hour (24 Hour format)</label>
                        <Field type="number" className="form-control" name="timeTargetingStartHour"/>
                    </div>

                    <div className="col-12 mb-2">                    
                        <label className="fancy">End Hour (24 Hour format)</label>
                        <Field type="number" className="form-control" name="timeTargetingEndHour" />
                    </div>
                    
                    <div className="col-md-12 mb-2">
                        <label className="fancy">Days</label>
                        <SelectComponent
                            options={daysTimezoneOptions}
                            name="daysTimezone"
                            value={values.timeTargetingDays}
                            onChange={setFieldValue}
                            onBlur={setFieldTouched}
                            error={errors.timeTargetingDays}
                            touched={touched.timeTargetingDays} />
                        
                    </div>                    

                </div>

            </div>            

        </div>    
    );
} 

export default TimeSetting; 