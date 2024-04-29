import React, {useEffect, useState, useRef} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { Formik, Form } from 'formik';
import { useParams } from "react-router-dom";
import { Field, ErrorMessage } from 'formik';
import { Link } from "react-router-dom";
import SelectComponent from '../../../../../components/Form/SelectComponent';
import axios from '../../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../../constants/constants';
import { notifySuccess, notifyError } from '../../../../../services/notification';
import PageLayout from "../../../../../components/Layout/PageLayout/PageLayout";
import {showLoader, hideLoader} from '../../../../../redux/reducers/ui/loaderSlice';

import {FormWrapper} from "../../ConfigFormStyle";
import {
    goalInitialValues,
    validationSchema, 
    StatusOptions,
    PaymentTypeOptions,
    PaymentCurrencyOptions
} from '../../goal/goalConfig';

function GoalAdd() {

    const { campaignId, id } = useParams();
    const [initialValues, setInitialValues] = useState(goalInitialValues);
    const globalgoals = useSelector(state => state.goal.dropdownGoals);
    const [pending, setPending] = useState(false);
    const formikRef = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();  

    useEffect(() => {
        async function fetchRevenueAndPayout() {
            if(id) {
                try {
                    dispatch(showLoader());
                    const response = await axios.get(`${BASE_SERVER_URL}/revenue-and-payouts/${id}`)
                    setInitialValues({...response.data});
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching revenue and payout details");
                }
            }
        }
        fetchRevenueAndPayout();
    }, [id]);

    const onSubmit = async (values) => {
        setPending(true);
        dispatch(showLoader());
        let method = id ? 'put' : 'post';
        let url = id ? `revenue-and-payouts/${id}` : 'revenue-and-payouts';
        axios({
            method: method,
            url: `${BASE_SERVER_URL}/${url}`,
            data: {
                kind: 'traklead.CampaignRevenueAndPayout',
                campaignId,
                ...values
            }
        })
        .then(response => {
            setPending(false);
            dispatch(hideLoader());
            notifySuccess(`Goal Created successfully`); 
            setTimeout(() => {
                navigate(`/campaigns/${campaignId}/goallist`);    
            }, 100);           
        })
        .catch(error => {
            setPending(false);
            dispatch(hideLoader());
            notifyError(`Error while creating Goal!`);
        });
    }


    return (
        <Formik
            innerRef={formikRef} 
            enableReinitialize={true}
            initialValues={initialValues}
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
                                        <Link to={`/campaign/detail/${campaignId}`}>
                                            <span><i className="las la-long-arrow-alt-left"></i></span>
                                        </Link>
                                    </div>
                                    <ul className="configNav">
                                        <li>
                                            <Link to={`/campaigns/${campaignId}/goallist`} className="active">
                                                <span>Goal</span>
                                            </Link>                                                 
                                        </li>
                                    </ul>
                                </div>
                                
                                <div className="col-md-12 col-lg-8">                   
                                    <div className="card m-b-20 shadow mb-2">                    
                                        <Form>                      
                                        
                                            <div className="card-header detailsCardhead">
                                                <span className="heading-color font-15">Add Goal</span>
                                                <button disabled={pending} type="submit" className="btn-info float-right">Save</button>            
                                            </div>
                                                
                                            <div className="card-body pt-2 pb-4">                            
                                                
                                                <div className="row">
                                                    <div className="col-md-12 mb-2">
                                                        <label className="fancy">Goal Value<span className="redstar">*</span></label>
                                                        <SelectComponent
                                                            options={globalgoals}
                                                            name="goalTitle"
                                                            value={values.goalTitle}
                                                            onChange={setFieldValue}
                                                            onBlur={setFieldTouched}
                                                            error={errors.goalTitle}
                                                            touched={touched.goalTitle} />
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

                                                    <div className="col-12"> 
                                                        <p className="mt-2 mb-2 heading">Revenue &amp; Payout</p>
                                                    </div>

                                                    <div className="col-md-6 mb-2">
                                                        <label className="fancy">Payment type<span className="redstar">*</span></label>
                                                        <SelectComponent
                                                            options={PaymentTypeOptions}
                                                            name="paymentType"
                                                            value={values.paymentType}
                                                            onChange={setFieldValue}
                                                            onBlur={setFieldTouched}
                                                            error={errors.paymentType}
                                                            touched={touched.paymentType} />
                                                    </div> 

                                                    <div className="col-md-6 mb-2">
                                                        <label className="fancy">Currency<span className="redstar">*</span></label>
                                                        <SelectComponent
                                                            options={PaymentCurrencyOptions}
                                                            name="paymentCurrency"
                                                            value={values.paymentCurrency}
                                                            onChange={setFieldValue}
                                                            onBlur={setFieldTouched}
                                                            error={errors.paymentCurrency}
                                                            touched={touched.paymentCurrency} />
                                                    </div>

                                                    <div className="col-md-6 mb-2">
                                                        <label className="fancy">Revenue<span className="redstar">*</span></label>
                                                        <Field type="number" className="form-control" name="revenue" />
                                                        <ErrorMessage name="revenue">
                                                                {errorMsg => <div className='error'>{errorMsg}</div>}   
                                                        </ErrorMessage> 
                                                    </div>

                                                    <div className="col-md-6 mb-2">
                                                        <label className="fancy">Payout<span className="redstar">*</span></label>
                                                        <Field type="number" className="form-control" name="payout" />
                                                        <ErrorMessage name="payout">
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

export default GoalAdd
