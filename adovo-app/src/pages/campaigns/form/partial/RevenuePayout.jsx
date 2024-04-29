import React from 'react';
import { Field, ErrorMessage } from 'formik';

import countries from "../../../../services/country";
import SelectComponent from '../../../../components/Form/SelectComponent';
import MultiSelectComponent from '../../../../components/Form/MultiSelectComponent';


import {
  PaymentTypeOptions,
  PaymentCurrencyOptions,
} from '../../campaignConfig';
import TextError from '../../../../components/Form/TextError';

const RevenuePayout = ({
  values,
  setFieldValue,
  errors,
  setFieldTouched,
  touched,
}) => {

  return (
    <div className="card mb-4">
      <div className="card-header mb-1">
        <h4 className="card-title m-0">
          <span className="float-right">
            <i className="fa fa-angle-down"></i>
          </span>
          Revenue and Payout
        </h4>
      </div>

      <div className="card-body">
        <div className="row">
          <div className="col-md-12 mb-2">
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

          <div className="col-md-12 mb-2">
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

          <div className="col-md-12 mb-2">
            <label className="fancy">
              Revenue<span className="redstar">*</span>
            </label>
            <Field type="number" className="form-control" name="revenue" />
            <ErrorMessage name="revenue" component={TextError} />
          </div>

          <div className="col-md-12 mb-2">
            <label className="fancy d-block">
              Payout<span className="redstar">*</span>
            </label>
            <Field type="number" className="form-control" name="payout" />
            <ErrorMessage name="payout" component={TextError} />
          </div>
          
          <div className="col-md-12 mb-2">
            <label className="fancy d-block">
            Goal<span className="redstar">*</span>
            </label>
            <Field type="text" className="form-control" name="goal" />
            <ErrorMessage name="goal" component={TextError} />
          </div>

          <div className="col-md-12 mb-2">
            <label className="fancy d-block">
              Geo<span className="redstar">*</span>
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
      </div>
    </div>
  );
};

export default RevenuePayout;
