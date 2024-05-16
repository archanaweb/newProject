import React from 'react'
import SelectComponent from '../../../../components/Form/SelectComponent'
import TextError from '../../../../components/Form/TextError'
import MultiSelectComponent from '../../../../components/Form/MultiSelectComponent'
import countries from '../../../../services/country'
import { DeepLinkOptions, DevicesOptions, OperatingSystemOptions, PaymentCurrencyOptions, PaymentTypeOptions, RedirectTypeOptions } from '../../campaignConfig'
import { ErrorMessage, Field } from 'formik'
import Radio from '../../../../components/Form/Radio'

function TrackingPaymentDetails({
    values,
    setFieldValue,
    errors,
    setFieldTouched,
    touched,
}) {
  return (
    <>
       <div className="tab-pane fade rounded show active">
        <h4 className="mb-3 h3 form-heading"> Tracking & Payments Details </h4>
        <div className="row m-0">
        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
        <div className="form-group">
        <label className="fancy">
            Preview Url
            </label>
            <Field as='textarea' className="form-control" name="previewurl"  />
            {/* <ErrorMessage name="previewurl" component={TextError} /> */}
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
        <div className="form-group">
            <label className="fancy">
              Tracking Link<span className="redstar">*</span>
            </label>
            <Field as='textarea'  className="form-control" name="trackingUrl"  />
            {/* <ErrorMessage name="previewurl" component={TextError} /> */}
          </div>
        </div>
        <div className="col-md-6 mb-3">
            <label className="fancy">
              Payment type<span className="redstar">*</span>
            </label>
            <SelectComponent
              options={PaymentTypeOptions}
              name="paymentType"
              value={values.paymentType}
              onChange={setFieldValue}
              onBlur={setFieldTouched}
              error={errors.paymentType}
              touched={touched.paymentType}
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="fancy">
              Currency<span className="redstar">*</span>
            </label>
            <SelectComponent
              options={PaymentCurrencyOptions}
              name="paymentCurrency"
              value={values.paymentCurrency}
              onChange={setFieldValue}
              onBlur={setFieldTouched}
              error={errors.paymentCurrency}
              touched={touched.paymentCurrency}
            />
          </div>
          {/* <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
          <div className="col-md-12 mb-3">
            <label className="fancy d-block">
              Currency<span className="redstar">*</span>
            </label>
            <SelectComponent
              options={PaymentCurrencyOptions}
              name="paymentCurrency"
              value={values.paymentCurrency}
              onChange={setFieldValue}
              onBlur={setFieldTouched}
              error={errors.paymentCurrency}
              touched={touched.paymentCurrency}
            />
          </div>
          </div> */}
          <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
        <div className="form-group">
        <label className="fancy">
            Trafficback Url
            </label>
            <Field as='textarea' className="form-control" name="trafficBackUrl"  />
            {/* <ErrorMessage name="previewurl" component={TextError} /> */}
          </div>
        </div>
          <div className="col-md-6 mb-3">
            <label className="fancy">
              Revenue<span className="redstar">*</span>
            </label>
            <Field type="number" className="form-control" name="revenue" />
            <ErrorMessage name="revenue" component={TextError} />
          </div>
            <div className="col-md-6 mb-3">
                <label className="fancy">
                Payout<span className="redstar">*</span>
                </label>
                <Field type="number" className="form-control" name="payout" />
                <ErrorMessage name="payout" component={TextError} />
            </div>
          <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
            <div className="col-md-12 mb-3">
                <label className="fancy d-block">
                Goal<span className="redstar">*</span>
                </label>
                <Field type="text" className="form-control" name="goal" />
                <ErrorMessage name="goal" component={TextError} />
            </div>
          </div>
          <div className="d-flex justify-content-between align-items-center gap-4 mb-3">
            <div className="col-md-12 mb-3">
                <label className="fancy d-block">
                Geo
                </label>
                <MultiSelectComponent
                options={countries}
                name="geoList"
                value={values.geoList}
                onChange={setFieldValue}
                onBlur={setFieldTouched}
                error={errors.geoList}
                touched={touched.geoList}
                />
            </div>
          </div>
          <div className="col-md-6 mb-3">
                    <label className="fancy">App Name</label>
                    <Field type="text" className="form-control" name="appName" />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="fancy">App ID</label>
                    <Field  type="text" className="form-control" name="appId" />
                </div>
            {/* <div className="d-flex justify-content-between align-items-start gap-4 mb-3">
            <div className="form-group">
            <label>Offer icon</label>
            <label className="fancy"></label>
                <Field type="file" name="image" id="image" className="form-control"  />
                <ErrorMessage name="name" component={TextError} />
            </div>
            <div className="form-group">
            <label className="fancy">
                Offer Name<span className="redstar">*</span>
                </label>
                <Field type="text" className="form-control" name="title"  />
                <ErrorMessage name="name" component={TextError} />
            </div>
            </div> */}

                <div className="col-md-12 mb-3">
                    <label className="fancy">Redirect Type</label>
                    <SelectComponent
                        options={RedirectTypeOptions}
                        name="redirectType"
                        value={values.redirectType}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.redirectType}
                        touched={touched.redirectType} />
                    {/* <p className="help mb-1">302 redirect is general (the common and usual redirect method)</p>
                    <p className="help mb-1">HTTP meta-redirect hides referrer the blank page via meta redirect</p>
                    <p className="help mb-1">JS meta-redirect - the referer is hidden via JS-redirect</p>
                    <p className="help">302 redirect with hidden referrer - your tracking domain is used instead of the traffic source (supported by not all the browsers)</p> */}
                </div>

                <div className="col-md-12 mb-3">
                    <label className="fancy"> Click Impression Session Duration</label>
                    <Field type="text" className="form-control" name="clickImpressionSessionLifespan" />
                    {/* <p className="help">Format: 1y2m3w4d5h6i7s<br/>
                    Scales must be one from: y(year), m(month), w(week), d(day), h(hour), i(minute), s(second)</p> */}
                </div>
                <div className="col-md-12 mb-3">
                    <label className="fancy"> Minimum Click Impression Session Duration</label>
                    <Field type="text" className="form-control" name="minimumClickImpressionSessionLifespan" />
                    {/* <p className="help">Format: 1y2m3w4d5h6i7s<br/>
                    Scales must be one from: y(year), m(month), w(week), d(day), h(hour), i(minute), s(second)</p> */}
                </div>

                <div className="col-md-12 mb-3">                      
                    <label className="fancy">Devices</label>
                    <MultiSelectComponent
                        options={DevicesOptions}
                        name="deviceList"
                        value={values.deviceList}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.deviceList}
                        touched={touched.deviceList} />
                    <p className="help m-0">Device to be used when working with smart link</p>
                </div>

                {/* <div className="col-md-12 mb-3">            
                    <label className="fancy">Operating System</label>
                    <SelectComponent
                        options={OperatingSystemOptions}
                        name="operatingSystem"
                        value={values.operatingSystem}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.operatingSystem}
                        touched={touched.operatingSystem} />
                </div> */}
                
                <div className='mb-3'>
                <label className="fancy">Deep Link</label>
                <div className="col-md-12 mb-3">                   
                    <Radio 
                      name='allowDeepLink'
                      label='enabled'
                      value='enabled'
                     />
                    <Radio 
                      name='allowDeepLink'
                      label='disabled'
                      value='disabled'
                     />
                    {/* <SelectComponent
                        options={DeepLinkOptions}
                        name="deepLink"
                        value={values.deepLink}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.deepLink}
                        touched={touched.deepLink} /> */}
                    <p className="help">Used to Enable/Disable Deep Link option while generating tracking link.</p>
                </div>
                </div>
                <div className='mb-3'>
                <label className="fancy">Allow Impression</label>
                <div className="col-md-12 mb-3">                   
                    <Radio 
                      name='allowImpression'
                      label='enabled'
                      value='enabled'
                     />
                    <Radio 
                      name='allowImpression'
                      label='disabled'
                      value='disabled'
                     />
                    {/* <SelectComponent
                        options={DeepLinkOptions}
                        name="deepLink"
                        value={values.deepLink}
                        onChange={setFieldValue}
                        onBlur={setFieldTouched}
                        error={errors.deepLink}
                        touched={touched.deepLink} /> */}
                    <p className="help">Used to Enable/Disable Deep Link option while generating tracking link.</p>
                </div>
                </div>
                
        </div>
        </div>
    </>
  )
}

export default TrackingPaymentDetails