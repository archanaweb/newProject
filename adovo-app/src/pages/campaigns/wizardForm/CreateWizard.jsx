import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Formik, Form } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import { notifySuccess, notifyError } from '../../../services/notification';
import { showLoader, hideLoader } from '../../../redux/reducers/ui/loaderSlice';
import PageLayout from '../../../components/Layout/PageLayout/PageLayout';
import { FormWrapper, WizardFormWrapper } from './CreateCampaignStyle';

import {
  campaignInitialValues,
  validationSchemaAdd,
  validationSchemaEdit,
} from '../campaignConfig';

import BasicDetail from './partial/BasicDetail';
import Tracking from './partial/Tracking';
import RevenuePayout from './partial/RevenuePayout';
import TrackingPaymentDetails from './partial/TrackingPaymentDetails';

const CreateWizardCampaign = () => {
const [step, setStep] = useState(1);
const [scrolled, setScrolled] = useState(false);

  const { id } = useParams();
  const [pending, setPending] = useState(false);
  const [initialValues, setInitialValues] = useState(campaignInitialValues);
  const navigate = useNavigate();
  const formikRef = useRef(null);

  const dispatch = useDispatch();
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 72) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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
    console.log('form data<><>', values)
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
        console.log('formData', values)
        return (
          <PageLayout>
            <WizardFormWrapper className="form-wrapper">
              <div className="header bg-white rounded">
                <div className="container-fluid px-0">
                  <div className={!scrolled? 'top-tabs': 'top-tabs fixed-tab'}>
                  <div className='p-1 d-flex justify-content-start align-items-center gap-3'>
                            <div className={step === 1 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(1)}>
                              <span>General Information</span>
                              <div class="progressStep"></div>
                            </div>
                            <div className={step === 2 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(2)}>
                              <span>Tracking & Payout</span>
                              <div class="progressStep"></div>
                            </div>
                            <div className={step === 3 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(3)}>
                              <span>Creatives</span>
                              <div class="progressStep"></div>
                            </div>
                            <div className={step === 4 ? 'text-primary stepItem active mb-2' : 'text-primary stepItem mb-2'} onClick={()=> setStep(4)}>
                              <span>Landing Page</span>
                              <div class="progressStep"></div>
                            </div>
                        </div> 
                  </div>
                  <div className='form-container'>
                  <div className="form-sticky">
                    <div className="right-container">
                      <div className="">
                        <Form className='addForm'>
                         { step === 1 && <> <BasicDetail
                            values={values}
                            setFieldValue={setFieldValue}
                            errors={errors}
                            setFieldTouched={setFieldTouched}
                            touched={touched}
                          />
                          <div className='pt-3 pb-2 d-flex gap-2 justify-content-end align-items-center'>
                            {/* <button type="submit" className='p-1 px-3 border rounded primary_bg btn text-white'>Save</button> */}
                            <button type="button" onClick={()=> setStep(2)} className='p-1 px-3 border rounded primary_bg btn text-white'>Next</button>
                          </div>
                           </>}
                           {step === 2 && <>
                           <TrackingPaymentDetails 
                            values={values}
                            setFieldValue={setFieldValue}
                            errors={errors}
                            setFieldTouched={setFieldTouched}
                            touched={touched}
                           />
                           <div className='pt-3 pb-2 d-flex gap-2 justify-content-end align-items-center'>
                              <button type="submit" className='p-1 px-3 border rounded primary_bg btn text-white'>Save</button>
                              <button type="button" onClick={()=> setStep(1)} className='p-1 px-3 border rounded primary_bg btn text-white'>Prev</button>
                           </div>
                           </>}
                        </Form>
                      </div>
                    </div>
                    {/* <div className='col-md-3'>
                        <div className='stepsWrap p-3 primary_bg'>
                            <div className={step === 1 ? 'd-flex flex-column align-items-center text-white stepItem active mb-2' : 'd-flex flex-column align-items-center text-white stepItem mb-2'}>
                                <i class="fa-regular fa-user"></i> 
                                <span>1. Basic Information</span>
                                <div className='stepProgress'></div>
                            </div>
                            <div className={step === 2 ? 'd-flex flex-column align-items-center text-white stepItem active mb-2' : 'd-flex flex-column align-items-center text-white stepItem mb-2'}>
                                <i class="fa-regular fa-user"></i> 
                                <span>2. Revenue, Payout & Goals</span>
                                <div className='stepProgress'></div>
                            </div>
                            <div className={step === 3 ? 'd-flex flex-column align-items-center text-white stepItem active mb-2' : 'd-flex flex-column align-items-center text-white stepItem mb-2'}>
                                <i class="fa-regular fa-user"></i> 
                                <span>3. Advanced Settings</span>
                                <div className='stepProgress'></div>
                            </div>
                            <div className={step === 3 ? 'd-flex flex-column align-items-center text-white stepItem active mb-2' : 'd-flex flex-column align-items-center text-white stepItem mb-2'}>
                                <i class="fa-regular fa-user"></i> 
                                <span>4. Targeting</span>
                                <div className='stepProgress'></div>
                            </div>
                        </div>
                    </div> */}
                  </div>
                  </div>
                </div>
              </div>
            </WizardFormWrapper>
          </PageLayout>
        );
      }}
    </Formik>
  );
};

export default CreateWizardCampaign;
