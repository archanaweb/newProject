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
  postbackInitialValues,
  postbackValidationSchema,
} from '../../../publisherConfig';
import {
  showLoader,
  hideLoader,
} from '../../../../../redux/reducers/ui/loaderSlice';
import SelectComponent from '../../../../../components/Form/SelectComponent';
import TextError from '../../../../../components/Form/TextError';

const Postback = () => {
  const { id } = useParams();
  const [pending, setPending] = useState(false);
  const [initialValues, setInitialValues] = useState(postbackInitialValues);
  const navigate = useNavigate();
  const formikRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchPostback() {
      if (id) {
        dispatch(showLoader());
        try {
          const { data } = await axios.get(
            `${BASE_SERVER_URL}/publisher/${id}/postback`
          );
          //This is the hack to avoid warning for null value
          const payload = {
            postbackType: data.postbackType === null ? '' : data.postbackType,
            postbackLevel:
              data.postbackLevel === null ? '' : data.postbackLevel,
            postbackConversionStatus:
              data.postbackConversionStatus === null
                ? ''
                : data.postbackConversionStatus,
            postback: data.postback === null ? '' : data.postback,
            postbackStatus:
              data.postbackStatus === null ? '' : data.postbackStatus,
          };
          setInitialValues(payload);
          dispatch(hideLoader());
        } catch (error) {
          dispatch(hideLoader());
          notifyError('Error while fetching publisher personal details');
        }
      }
    }
    fetchPostback();
  }, [id]);

  const navigateToNextPage = (values) => {
    formikRef.current.setTouched({
      postbackType: true,
      postbackLevel: true,
      postbackConversionStatus: true,
      postback: true,
      postbackStatus: true,
    });
    formikRef.current.validateForm().then(() => {
      if (Object.keys(formikRef.current.errors).length === 0) {
        submitForm(values, '/publisher/add/payment/', true);
      }
    });
  };

  const submitForm = (values, navigateTo, continueNext) => {
    setPending(true);
    dispatch(showLoader());
    const url = `${BASE_SERVER_URL}/publisher/${id}/postback`;
    axios({
      method: 'put',
      url: url,
      data: {
        kind: 'traklead.PublisherPostback',
        ...values,
      },
    })
      .then((response) => {
        setPending(false);
        dispatch(hideLoader());
        notifySuccess('Publisher postback updated successfully');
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
        notifyError('Error while updating postback to publisher!');
      });
  };

  const onSubmit = async (values) => {
    submitForm(values, '/publishers/', false);
  };

  return (
    <div className="rounded px-4">
      <h4 className="mb-4">Postback</h4>
      <Formik
        innerRef={formikRef}
        enableReinitialize={true}
        initialValues={initialValues}
        validationSchema={postbackValidationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue, values, setFieldTouched, errors, touched }) => {
          return (
            <Form>
              <div className="row">
                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Postback Type<span className="redstar">*</span>
                  </label>
                  <SelectComponent
                    options={[
                      { value: 'POST_BACK', label: 'Postback' },
                      {
                        value: 'HTML_PIXEL',
                        label: 'Html Pixel(Cookie-based)',
                      },
                    ]}
                    name="postbackType"
                    value={values.postbackType}
                    onChange={setFieldValue}
                    onBlur={setFieldTouched}
                    error={errors.postbackType}
                    touched={touched.postbackType}
                  />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Level<span className="redstar">*</span>
                  </label>
                  <SelectComponent
                    options={[
                      { value: 'GLOBAL', label: 'Global' },
                      { value: 'OFFER', label: 'Offer' },
                    ]}
                    name="postbackLevel"
                    value={values.postbackLevel}
                    onChange={setFieldValue}
                    onBlur={setFieldTouched}
                    error={errors.postbackLevel}
                    touched={touched.postbackLevel}
                  />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Conversion Status<span className="redstar">*</span>
                  </label>
                  <SelectComponent
                    options={[
                      { value: 'APPROVED', label: 'Approved' },
                      { value: 'PENDING', label: 'Pending' },
                      { value: 'DECLINED', label: 'Declined' },
                      { value: 'HOLD', label: 'Hold' },
                    ]}
                    name="postbackConversionStatus"
                    value={values.postbackConversionStatus}
                    onChange={setFieldValue}
                    onBlur={setFieldTouched}
                    error={errors.postbackConversionStatus}
                    touched={touched.postbackConversionStatus}
                  />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Postback<span className="redstar">*</span>
                  </label>
                  <Field
                    name="postback"
                    as="textarea"
                    className="form-control"
                  />
                  <ErrorMessage name="postback" component={TextError} />
                </div>

                <div className="col-md-12 mb-2">
                  <label className="fancy">
                    Status<span className="redstar">*</span>
                  </label>
                  <SelectComponent
                    options={[
                      { value: 'ACTIVE', label: 'Active' },
                      { value: 'INACTIVE', label: 'Inactive' },
                    ]}
                    name="postbackStatus"
                    value={values.postbackStatus}
                    onChange={setFieldValue}
                    onBlur={setFieldTouched}
                    error={errors.postbackStatus}
                    touched={touched.postbackStatus}
                  />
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
};

export default Postback;
