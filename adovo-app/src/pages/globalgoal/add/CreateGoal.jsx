import React, {useState, useRef} from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import axios from '../../../services/axios';
import { BASE_SERVER_URL } from '../../../constants/constants';
import { notifySuccess, notifyError } from '../../../services/notification';
import {showLoader, hideLoader} from '../../../redux/reducers/ui/loaderSlice';
import PageLayout from "../../../components/Layout/PageLayout/PageLayout";
import { FormWrapper } from "./CreateGoalStyle";
import { fetchDropdownGoals } from '../../../redux/reducers/goal/goal-slice';

import {
    goalInitialValues,
    validationSchema
} from "../GoalConfig";

const CreateGoal  = () => { 

    const [pending, setPending] = useState(false);
    const [initialValues] = useState(goalInitialValues);
    const formikRef = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();  

    const onSubmit = async (values) => {
        setPending(true);
        dispatch(showLoader());
        axios({
            method: 'post',
            url: `${BASE_SERVER_URL}/goals`,
            data: {
                kind: 'traklead.Goal',
                ...values
            }
        })
        .then(response => {
            setPending(false);
            dispatch(hideLoader());
            notifySuccess(`Goal Created successfully`); 
            dispatch(fetchDropdownGoals());
            setTimeout(() => {
                navigate('/goal/list');    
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
            () => {
                return(       

                    <PageLayout>
                        <FormWrapper className="form-wrapper">      
                            <div className="header">
                                <div className="container-fluid p-0">        
                                    <div className="row">                             
                                        <div className="col-md-12"> 
                                            <Form>
                                                <div className="card mb-4">
                                                    
                                                    <div className="card-header">
                                                        <h4 className="card-title m-0">
                                                            <span className="float-right"><i className="fa fa-angle-down"></i></span>
                                                            Add Global Goal
                                                        </h4>
                                                    </div>

                                                    <div className="card-body">
                                                        <div className="mb-4">
                                                            <label className="fancy">Goal Name<span className="redstar">*</span></label>
                                                            <Field type="text" className="form-control" name="name" />
                                                            <ErrorMessage name="name">
                                                                {errorMsg => <div className='error'>{errorMsg}</div>}   
                                                            </ErrorMessage> 
                                                            <p className="m-0 help">Here you have to enter the Goal Value</p>
                                                        </div>

                                                        <div className="mb-2">
                                                            <button disabled={pending} type="submit" className="btn-info btn-save mr-2">Create</button> 
                                                        </div>
                                                    </div>
                                                </div>    
                                            </Form>                                                                        
                                        </div>                        
                                    </div> 
                                </div>  
                            </div>         
                        </FormWrapper>
                    </PageLayout>        
                    
                    )
                }
            }
        </Formik>  
    );
}

export default CreateGoal;