import React, {useEffect, useState, useRef} from 'react';
import { useDispatch } from 'react-redux';
import { Formik, Field, Form , ErrorMessage} from 'formik';
import { Link, useNavigate, useParams } from "react-router-dom";
import SelectComponent from '../../../../../components/Form/SelectComponent';
import axios from '../../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../../constants/constants';
import { notifySuccess, notifyError } from '../../../../../services/notification';
import PageLayout from "../../../../../components/Layout/PageLayout/PageLayout";
import {showLoader, hideLoader} from '../../../../../redux/reducers/ui/loaderSlice';

import {FormWrapper} from "../../ConfigFormStyle";
import {validationSchema, StatusOptions, landingPageInitialValues} from "../../landingpage/landingpageConfig";

function LandingPageAdd() {

    const { campaignId, id } = useParams();
    const [landingPageDetail, setLandingPageDetail] = useState(landingPageInitialValues);
    const dispatch = useDispatch();
    const [pending, setPending] = useState(false);
    const formikRef = useRef(null);
    const navigate = useNavigate();  

    useEffect(() => {
        async function fetchCampaign() {
            if(id) {
                try {
                    dispatch(showLoader());
                    const response = await axios.get(`${BASE_SERVER_URL}/${campaignId}/landingPages/${id}`)
                    setLandingPageDetail({...response.data});
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching landing page details");
                }
            }
        }
        fetchCampaign();
    }, [id, campaignId, dispatch]);

    const onSubmit = async (values) => {
        setPending(true);
        dispatch(showLoader());
        let method = id ? 'put' : 'post';
        let url = id ? `landingPages/${id}` : 'landingPages';
        axios({
            method: method,
            url: `${BASE_SERVER_URL}/${campaignId}/${url}`,
            data: {
                kind: 'traklead.CampaignLandingPage',
                campaignId,
                ...values
            }
        })
        .then(response => {
            setPending(false);
            dispatch(hideLoader());
            notifySuccess(`Goal Created successfully`); 
            setTimeout(() => {
                navigate(`/campaigns/${campaignId}/landingpage`);    
            }, 100);           
        })
        .catch(error => {
            setPending(false);
            dispatch(hideLoader());
            notifyError(`Error while creating Landing page!`);
        });
    }


    return (

        <Formik
            innerRef={formikRef} 
            enableReinitialize={true}
            initialValues={landingPageDetail}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
        >
            {
                ({values, setFieldValue, errors, setFieldTouched, touched}) => {
                    return( 
                        <PageLayout>
                            <FormWrapper className="row">
                                <div className="col-lg-2">
                                    <div className="backto">
                                        <Link to={`/campaign/detail/${campaignId}`} className="">
                                            <span><i className="las la-long-arrow-alt-left"></i></span>
                                        </Link>
                                    </div>
                                    <ul className="configNav">
                                        <li>
                                            <Link to={`/campaigns/${campaignId}/landingpage`} className="active">
                                                <span>Landing Page</span>
                                            </Link>                                                 
                                        </li>
                                    
                                    </ul>
                                </div>
                                
                                <div className="col-md-12 col-lg-8">                   
                                    <div className="card m-b-20 shadow mb-2">                    
                                        <Form>                      
                                            <div className="card-header detailsCardhead">
                                                <span className="heading-color font-15">Add Landing Page</span>
                                                <button disabled={pending} type="submit" className="btn-info float-right">Save</button>            
                                            </div>
                                            
                                            <div className="card-body pt-2 pb-4">                            
                                                
                                                <div className="row">
                                                    <div className="col-md-12 mb-2">
                                                        <label className="fancy">Title<span className="redstar">*</span></label>
                                                        <Field type="text" className="form-control" name="title" />
                                                        <ErrorMessage name="title">
                                                                {errorMsg => <div className='error'>{errorMsg}</div>}   
                                                        </ErrorMessage> 
                                                    </div>

                                                    <div className="col-sm-12 mb-2">
                                                        <label className="fancy">Status<span className="redstar">*</span></label>                    
                                                        <SelectComponent
                                                            options={StatusOptions}
                                                            name="status"
                                                            value={values.status}
                                                            onChange={setFieldValue}
                                                            onBlur={setFieldTouched}
                                                            error={errors.status}
                                                            touched={touched.status} /> 
                                                    </div>

                                                    <div className="col-sm-12 col-md-12 col-lg-12">
                                                        <label className="fancy">URL<span className="redstar">*</span></label>
                                                        <Field type="url" className="form-control" name="url" />
                                                        <ErrorMessage name="url">
                                                                {errorMsg => <div className='error'>{errorMsg}</div>}   
                                                        </ErrorMessage> 
                                                    </div>                                    
                                                </div> 
                                            </div>
                                        </Form>
                                    </div>  
                                </div>

                            </FormWrapper>
                        </PageLayout>
                    )
                }
            }
        </Formik>  
        
    ) 
}

export default LandingPageAdd
