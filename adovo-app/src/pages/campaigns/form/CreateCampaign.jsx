import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Formik, Form } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import { notifySuccess, notifyError } from '../../../services/notification';
import { showLoader, hideLoader } from '../../../redux/reducers/ui/loaderSlice';
import PageLayout from '../../../components/Layout/PageLayout/PageLayout';
import { FormWrapper } from './CreateCampaignStyle';

import {
  campaignInitialValues,
  validationSchemaAdd,
  validationSchemaEdit,
} from '../campaignConfig';

import BasicDetail from './partial/BasicDetail';
import Tracking from './partial/Tracking';
import RevenuePayout from './partial/RevenuePayout';

const CreateCampaign = () => {
  const { id } = useParams();
  const [pending, setPending] = useState(false);
  const [initialValues, setInitialValues] = useState(campaignInitialValues);
  const navigate = useNavigate();
  const formikRef = useRef(null);

  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchCampaign() {
      if (id) {
        try {
          dispatch(showLoader());
          const response = await axios.get(
            `${BASE_SERVER_URL}/campaigns/${id}`
          );
          setInitialValues({ ...response.data });
          dispatch(hideLoader());
        } catch (error) {
          dispatch(hideLoader());
          notifyError('Error while fetching campaign details');
        }
      }
    }
    fetchCampaign();
  }, [id, dispatch]);

  const onSubmit = async (values) => {
    setPending(true);
    dispatch(showLoader());
    const baseUrl = `${BASE_SERVER_URL}/campaigns`;
    const url = id ? `${baseUrl}/${id}` : `${baseUrl}`;
    const method = id ? 'put' : 'post';
    const message = id ? 'Basic detail updated' : 'created';
    const kind = id
      ? 'traklead.CampaignBasicDetailUpdate'
      : 'traklead.CampaignBasicDetail';
    axios({
      method: method,
      url: url,
      data: {
        kind: kind,
        ...values,
      },
    })
      .then((response) => {
        setPending(false);
        dispatch(hideLoader());
        notifySuccess(`Campaign ${message} successfully`);
        setTimeout(() => {
          navigate('/campaigns/manage');
        }, 100);
      })
      .catch((error) => {
        setPending(false);
        dispatch(hideLoader());
        notifyError(`Error while ${message} campaign!`);
      });
  };

  return (
    <Formik
      innerRef={formikRef}
      enableReinitialize={true}
      initialValues={initialValues}
      validationSchema={id ? validationSchemaEdit : validationSchemaAdd}
      onSubmit={onSubmit}
    >
      {({ values, setFieldValue, errors, setFieldTouched, touched }) => {
        return (
          <PageLayout>
            <FormWrapper className="form-wrapper">
              <div className="header bg-white py-2 rounded">
                <div className="container-fluid px-1">
                  <div className="row">
                    <div className="col-md-8 right-container offset-md-2">
                      <div className="tab-content rounded">
                        <Form>
                          <BasicDetail
                            values={values}
                            setFieldValue={setFieldValue}
                            errors={errors}
                            setFieldTouched={setFieldTouched}
                            touched={touched}
                          />
                          <Tracking
                            id={id}
                            values={values}
                            setFieldValue={setFieldValue}
                            errors={errors}
                            setFieldTouched={setFieldTouched}
                            touched={touched}
                          />
                          {id ? null : (
                            <RevenuePayout
                              values={values}
                              setFieldValue={setFieldValue}
                              errors={errors}
                              setFieldTouched={setFieldTouched}
                              touched={touched}
                            />
                          )}
                          <button
                            disabled={pending}
                            type="submit"
                            className="btn-info btn-save mr-2"
                          >
                            {id ? 'Update' : 'Create'}
                          </button>
                        </Form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FormWrapper>
          </PageLayout>
        );
      }}
    </Formik>
  );
};

export default CreateCampaign;
