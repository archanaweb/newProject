import React, { useState, useEffect, useRef } from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';

import axios from '../../../../../services/axios';
import countries from '../../../../../services/country';
import { BASE_SERVER_URL } from '../../../../../constants/constants';
import {
  notifySuccess,
  notifyError,
} from '../../../../../services/notification';
import { personalDetailInitialValues } from '../../../publisherConfig';
import ManagerDropdown from '../../../../../components/Form/ManagerDropdown';
import SelectComponent from '../../../../../components/Form/SelectComponent';
import { fetchDropdowndPublishers } from '../../../../../redux/reducers/publisher/publisherSlice';
import {
  showLoader,
  hideLoader,
} from '../../../../../redux/reducers/ui/loaderSlice';
import TextError from '../../../../../components/Form/TextError';

const PersonalDetail = () => {
  const { id } = useParams();
  const [pending, setPending] = useState(false);
  const [initialValues, setInitialValues] = useState(
    personalDetailInitialValues
  );
  const navigate = useNavigate();
  const formikRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchPublisher() {
      if (id) {
        dispatch(showLoader());
        try {
          const { data } = await axios.get(
            `${BASE_SERVER_URL}/publishers/${id}`
          );

          const initialValue = {
            email: data.email,
            companyName: data.companyName,
            contactPerson: data.contactPerson,
            password: '',
            confirmPassword: '',
            managerId: data.managerId,
            status: data.status,
            street: data.street,
            city: data.city,
            country: data.country,
            zipcode: data.zipcode,
            tel: data.tel,
            skype: data.skype,
          };
          setInitialValues(initialValue);
          dispatch(hideLoader());
        } catch (error) {
          dispatch(hideLoader());
          notifyError('Error while fetching publisher personal details');
        }
      }
    }
    fetchPublisher();
  }, [id, dispatch]);

  const navigateToNextPage = (values) => {
    formikRef.current.setTouched({
      email: true,
      companyName: true,
      contactPerson: true,
      password: true,
      confirmPassword: true,
      managerId: true,
      status: true,
      tel: true,
    });
    formikRef.current.validateForm().then(() => {
      if (Object.keys(formikRef.current.errors).length === 0) {
        submitForm(values, '/publishers/add/postback/', true);
      }
    });
  };

  const submitForm = (values, navigateTo, continueNext) => {
    setPending(true);
    dispatch(showLoader());
    const baseUrl = `${BASE_SERVER_URL}/publishers`;
    const url = id ? `${baseUrl}/${id}` : `${baseUrl}`;
    const method = id ? 'put' : 'post';
    const message = id ? 'personal information updated' : 'created';
    axios({
      method: method,
      url: url,
      data: {
        kind: 'traklead.PublisherBasicDetail',
        ...values,
      },
    })
      .then((response) => {
        dispatch(hideLoader());
        setPending(false);
        notifySuccess(`Publisher ${message} successfully`);
        dispatch(fetchDropdowndPublishers());
        setTimeout(() => {
          if (continueNext) {
            navigate(navigateTo + response.data.id);
          } else {
            navigate(navigateTo);
          }
        }, 100);
      })
      .catch((error) => {
        dispatch(hideLoader());
        setPending(false);
        notifyError(`Error while ${message} publisher!`);
      });
  };

  const onSubmit = (values) => {
    submitForm(values, '/publishers/', false);
  };

  const personalDetailValidationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Please enter email'),
    companyName: Yup.string()
      .min(2, 'Minimum should be 2 characters')
      .required('Please enter company name'),
    contactPerson: Yup.string()
      .min(2, 'Minimum should be 2 characters')
      .required('Please enter contact person name'),
    password: id
      ? null
      : Yup.string()
          .min(8, 'Password minimum length 8 character')
          .required('Please enter password'),
    confirmPassword: id
      ? null
      : Yup.string()
          .oneOf(
            [Yup.ref('password'), null],
            'Confirm Password should be same as Password'
          )
          .required('Please enter confirm password'),
    managerId: Yup.string().required('Please select manager'),
    status: Yup.string().required('Please select status'),
    tel: Yup.string().required('Please enter Tel'),
  });

  return (
    <div className="tab-pane fade rounded show active px-4">
      <h4 className="mb-4"> Details </h4>

      <Formik
        innerRef={formikRef}
        enableReinitialize={true}
        initialValues={initialValues}
        validationSchema={personalDetailValidationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue, values, setFieldTouched, errors, touched }) => {
          return (
            <Form>
              <div className="row">
                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Email<span className="redstar">*</span>
                  </label>
                  <Field type="text" className="form-control" name="email" />
                  <ErrorMessage name="email" component={TextError} />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Company Name<span className="redstar">*</span>
                  </label>
                  <Field
                    type="text"
                    className="form-control"
                    name="companyName"
                  />
                  <ErrorMessage name="companyName" component={TextError} />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Contact Person<span className="redstar">*</span>
                  </label>
                  <Field
                    type="text"
                    className="form-control"
                    name="contactPerson"
                  />
                  <ErrorMessage name="contactPerson" component={TextError} />
                </div>
                {id ? null : (
                  <>
                    <div className="col-md-12 mb-2">
                      <label className="fancy">
                        Password<span className="redstar">*</span>
                      </label>
                      <Field
                        type="password"
                        className="form-control"
                        name="password"
                      />
                      <ErrorMessage name="password" component={TextError} />
                      <p className="form-help m-0 mt-1">
                        Password minimum length 8 character.
                      </p>
                    </div>

                    <div className="col-md-12 mb-2">
                      <label className="fancy">
                        Confirm Password<span className="redstar">*</span>
                      </label>
                      <Field
                        type="password"
                        className="form-control"
                        name="confirmPassword"
                      />
                      <ErrorMessage
                        name="confirmPassword"
                        component={TextError}
                      />

                      <p className="form-help m-0 mt-1">
                        Confirm Password same as Password.
                      </p>
                    </div>
                  </>
                )}
                <ManagerDropdown
                  name="managerId"
                  value={values.managerId}
                  onChange={setFieldValue}
                  onBlur={setFieldTouched}
                  error={errors.managerId}
                  touched={touched.managerId}
                />

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Status<span className="redstar">*</span>
                  </label>
                  <SelectComponent
                    options={[
                      { value: '', label: 'Select Status' },
                      { value: 'ACTIVE', label: 'Active' },
                      { value: 'INACTIVE', label: 'Inactive' },
                      { value: 'PENDING', label: 'Pending' },
                    ]}
                    name="status"
                    value={values.status}
                    onChange={setFieldValue}
                    onBlur={setFieldTouched}
                    error={errors.status}
                    touched={touched.status}
                  />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">Street</label>
                  <Field type="text" className="form-control" name="street" />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">City</label>
                  <Field type="text" className="form-control" name="city" />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">Country</label>
                  <SelectComponent
                    options={countries}
                    name="country"
                    value={values.country}
                    onChange={setFieldValue}
                    onBlur={setFieldTouched}
                    error={errors.country}
                    touched={touched.country}
                  />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">Zipcode</label>
                  <Field type="text" className="form-control" name="zipcode" />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Tel<span className="redstar">*</span>
                  </label>
                  <Field type="tel" className="form-control" name="tel" />
                  <ErrorMessage name="tel" component={TextError} />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">I am / Skype</label>
                  <Field type="text" className="form-control" name="skype" />
                </div>
              </div>

              <div className="row mt-4">
                <div className="col-md-12 text-right">
                  <button
                    disabled={pending}
                    type="submit"
                    className="btn-info btn-save mr-2"
                  >
                    {id ? 'Update' : 'Create'}
                  </button>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default PersonalDetail;
