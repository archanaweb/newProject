import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import { useDispatch } from 'react-redux';

import axios from '../../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../../constants/constants';
import {
  notifySuccess,
  notifyError,
} from '../../../../../services/notification';
import {
  paymentInitialValues,
  paymentValidationSchema,
} from '../../../publisherConfig';
import {
  showLoader,
  hideLoader,
} from '../../../../../redux/reducers/ui/loaderSlice';
import SelectComponent from '../../../../../components/Form/SelectComponent';
import TextError from '../../../../../components/Form/TextError';
function PaymentMethod() {
  const { id } = useParams();
  const [pending, setPending] = useState(false);
  const [initialValues, setInitialValues] = useState(paymentInitialValues);
  const navigate = useNavigate();
  const formikRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchPaymentDetail() {
      if (id) {
        dispatch(showLoader());
        try {
          const { data } = await axios.get(
            `${BASE_SERVER_URL}/publisher/${id}/payment`
          );
          //This is the hack to avoid warning for null value
          const payload = {
            paymentMethod:
              data.paymentMethod === null ? '' : data.paymentMethod,
            beneficiaryName:
              data.beneficiaryName === null ? '' : data.beneficiaryName,
            bankName: data.bankName === null ? '' : data.bankName,
            routingABASwiftNumber:
              data.routingABASwiftNumber === null
                ? ''
                : data.routingABASwiftNumber,
            accountNumber:
              data.accountNumber === null ? '' : data.accountNumber,
          };
          setInitialValues(payload);
          dispatch(hideLoader());
        } catch (error) {
          dispatch(hideLoader());
          notifyError('Error while fetching publisher personal details');
        }
      }
    }
    fetchPaymentDetail();
  }, [id]);

  const navigateToNextPage = (values) => {
    formikRef.current.setTouched({
      paymentMethod: true,
      beneficiaryName: true,
      bankName: true,
      routingABASwiftNumber: true,
      accountNumber: true,
    });
    formikRef.current.validateForm().then(() => {
      if (Object.keys(formikRef.current.errors).length === 0) {
        submitForm(values, '/publisher/add/setting/', true);
      }
    });
  };

  const submitForm = (values, navigateTo, continueNext) => {
    setPending(true);
    dispatch(showLoader());
    const url = `${BASE_SERVER_URL}/publisher/${id}/payment`;
    axios({
      method: 'put',
      url: url,
      data: {
        kind: 'traklead.PublisherPayment',
        ...values,
      },
    })
      .then((response) => {
        setPending(false);
        dispatch(hideLoader());
        notifySuccess('Publisher payment details updated successfully');
        setTimeout(() => {
          if (continueNext) {
            navigate(navigateTo + response.data.id);
          } else {
            navigate(navigateTo);
          }
        }, 100);
      })
      .catch((error) => {
        setPending(false);
        dispatch(hideLoader());
        notifyError('Error while updating payment details publisher!');
      });
  };

  const onSubmit = async (values) => {
    submitForm(values, '/publishers/', false);
  };

  return (
    <div className="rounded px-4">
      <h4 className="mb-4">Payment Method</h4>
      <Formik
        innerRef={formikRef}
        enableReinitialize={true}
        initialValues={initialValues}
        validationSchema={paymentValidationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue, values, setFieldTouched, errors, touched }) => {
          return (
            <Form>
              <div className="row">
                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Payment Method<span className="redstar">*</span>
                  </label>
                  <SelectComponent
                    options={[
                      { value: 'WIRE', label: 'Wire' },
                      { value: 'PAYPAL', label: 'Paypal' },
                      { value: 'PAYNEER', label: 'Payneer' },
                    ]}
                    name="paymentMethod"
                    value={values.paymentMethod}
                    onChange={setFieldValue}
                    onBlur={setFieldTouched}
                    error={errors.paymentMethod}
                    touched={touched.paymentMethod}
                  />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Beneficiary Name<span className="redstar">*</span>
                  </label>
                  <Field
                    type="text"
                    name="beneficiaryName"
                    className="form-control"
                  />
                  <ErrorMessage name="beneficiaryName" component={TextError} />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Bank Name<span className="redstar">*</span>
                  </label>
                  <Field type="text" name="bankName" className="form-control" />
                  <ErrorMessage name="bankName" component={TextError} />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Routing / ABA / Swift Number
                    <span className="redstar">*</span>
                  </label>
                  <Field
                    type="text"
                    name="routingABASwiftNumber"
                    className="form-control"
                  />
                  <ErrorMessage
                    name="routingABASwiftNumber"
                    component={TextError}
                  />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Account Number<span className="redstar">*</span>
                  </label>
                  <Field
                    type="text"
                    name="accountNumber"
                    className="form-control"
                  />
                  <ErrorMessage name="accountNumber" component={TextError} />
                </div>
              </div>

              <div className="row mt-4">
                <div className="col-md-12 text-right">
                  <button
                    type="submit"
                    className="btn-info btn-save mr-2"
                    disabled={pending}
                  >
                    Update
                  </button>
                  <button
                    disabled={pending}
                    type="button"
                    onClick={() => navigateToNextPage(values)}
                    className="btn-info btn-save mr-2"
                  >
                    Update Continuue
                  </button>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
}

export default PaymentMethod;
