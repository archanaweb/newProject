import React from 'react';
import { Field, ErrorMessage } from 'formik';
import countries from '../../../../services/country';
import MultiSelectComponent from '../../../../components/Form/MultiSelectComponent';
import SelectComponent from '../../../../components/Form/SelectComponent';
import TextError from '../../../../components/Form/TextError';

const RevenuePayoutItem = ({
  index,
  item,
  setFieldValue,
  errors,
  setFieldTouched,
  touched,
}) => {
  return (
    <div className="row">
      <div className="col-md-12 mb-2 align-self-center">
        <div className="form-check">
          <Field
            className="form-check-input"
            type="radio"
            value="yes"
            id="defaultGoal"
            name={`items.${index}.defaultGoal`}
          />
          <label className="form-check-label fancy" htmlFor="defaultGoal">
            Default
          </label>
        </div>
      </div>

      <div className="col-md-12 mb-2">
        <div className="mb-2">
          <label className="fancy p-0 mr-5 d-inline">Country</label>
          <div className="d-inline">
            <Field
              className="form-check-input"
              type="checkbox"
              id="countryExclude"
              name={`items.${index}.countryExclude`}
            />
            <label
              className="form-check-label fancy ml-2"
              htmlFor="countryExclude"
            >
              Exclude
            </label>
          </div>
        </div>
        <div className="mb-2">
          <MultiSelectComponent
            options={countries}
            name={`items.${index}.countries`}
            value={item.countries}
            onChange={setFieldValue}
            onBlur={setFieldTouched}
            error={errors.items ? errors.items[index].countries : ''}
            touched={touched.items ? touched.items[index].countries : ''}
          />
        </div>
      </div>

      <div className="col-md-12 mb-2">
        <label className="fancy">
          Payment type<span className="redstar">*</span>
        </label>

        <SelectComponent
          options={[
            { value: '', label: 'Select Payment type' },
            { value: 'CPC', label: 'CPC (Fixed Payout)' },
            { value: 'CPL', label: 'CPL (Fixed Payout)' },
            { value: 'CPS', label: 'CPS (Revenue Share)' },
            { value: 'CPI', label: 'CPI (Fixed Payout)' },
            { value: 'CPA', label: 'CPA (Fixed Payout)' },
          ]}
          name={`items.${index}.paymentType`}
          value={item.paymentType}
          onChange={setFieldValue}
          onBlur={setFieldTouched}
          error={errors.items ? errors.items[index].paymentType : ''}
          touched={touched.items ? touched.items[index].paymentType : ''}
        />
      </div>

      <div className="col-md-4 mb-2">
        <label className="fancy">
          Currency<span className="redstar">*</span>
        </label>
        <SelectComponent
          options={[
            { value: '', label: 'Select Currency' },
            { value: 'USD', label: 'USD' },
            { value: 'EUR', label: 'EUR' },
            { value: 'GBP', label: 'GBP' },
            { value: 'AUD', label: 'AUD' },
            { value: 'INR', label: 'INR' },
          ]}
          name={`items.${index}.paymentCurrency`}
          value={item.paymentCurrency}
          onChange={setFieldValue}
          onBlur={setFieldTouched}
          error={errors.items ? errors.items[index].paymentCurrency : ''}
          touched={touched.items ? touched.items[index].paymentCurrency : ''}
        />
      </div>

      <div className="col-md-4 mb-2">
        <label className="fancy">
          Revenue<span className="redstar">*</span>
        </label>
        <Field
          name={`items.${index}.revenue`}
          type="number"
          className="form-control"
        />
        <ErrorMessage name={`items.${index}.revenue`} component={TextError} />
      </div>

      <div className="col-md-4 mb-2">
        <label className="fancy">
          Payout<span className="redstar">*</span>
        </label>
        <Field
          name={`items.${index}.payout`}
          type="number"
          className="form-control"
        />
        <ErrorMessage name={`items.${index}.payout`} component={TextError} />
      </div>
    </div>
  );
};

export default RevenuePayoutItem;
