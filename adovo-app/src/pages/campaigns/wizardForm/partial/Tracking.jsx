import React from 'react';
import { Field, ErrorMessage } from 'formik';
import TextError from '../../../../components/Form/TextError';

const Tracking = ({
  id,
  values,
  setFieldValue,
  errors,
  setFieldTouched,
  touched,
}) => {
  return (
    <div className="card mb-4">
      <div className="card-header mb-4">
        <h4 className="card-title m-0">
          <span className="float-right">
            <i className="fa fa-angle-down"></i>
          </span>
          Tracking
        </h4>
      </div>
      <div className="row m-0">
        <div className="col-md-12 mb-2">
          <label className="fancy">Preview Url</label>
          <Field type="text" className="form-control" name="previewUrl" />
          <ErrorMessage name="previewUrl" component={TextError} />

          <p className="m-0 help">
            This link is provided by your advertiser and used to track user
            activity. You should add our macro to this link for s2s integration.
            clickid" is mandatory
          </p>
        </div>

        {id ? null : (
          <div className="col-md-12 mb-2">
            <label className="fancy">
              Tracking Url<span className="redstar">*</span>
            </label>
            <Field type="text" className="form-control" name="trackingUrl" />
            <ErrorMessage name="trackingUrl" component={TextError} />

            <p className="m-0 help">
              This link is provided by your advertiser and used to track user
              activity. You should add our macro to this link for s2s
              integration. clickid is mandatory
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tracking;
