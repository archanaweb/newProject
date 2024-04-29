import React, {useState, useEffect, useRef} from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import { useNavigate, useParams } from "react-router-dom";
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';

import MultiSelectComponent from '../../../../components/Form/MultiSelectComponent';
import SelectComponent from '../../../../components/Form/SelectComponent';
import axios from '../../../../services/axios';
import { BASE_SERVER_URL } from '../../../../constants/constants';
import { notifySuccess, notifyError } from '../../../../services/notification';
import { fetchDropdownUser } from '../../../../redux/reducers/auth/userDetailSlice';
import {personalDetailInitialValues} from '../../managerConfig';
import {showLoader, hideLoader} from '../../../../redux/reducers/ui/loaderSlice';

function PersonalDetail() {

    const { id } = useParams();
    const [pending, setPending] = useState(false);
    const [initialValues, setInitialValues] = useState(personalDetailInitialValues);
    const navigate = useNavigate();
    const [userRoles, setUserRoles] = useState([]);
    const formikRef = useRef(null);
    const dispatch = useDispatch();
    
    useEffect(() => {
        async function fetchRoles() {
            try {
                dispatch(showLoader());
                const response = await axios.get(`${BASE_SERVER_URL}/roles/dropdown`)
                setUserRoles(response.data.items);
                dispatch(hideLoader());
            } catch(error) {
                dispatch(hideLoader());
                notifyError("Error while fetching user personal details");
            }
        }
        fetchRoles();
    }, [dispatch]);

    useEffect(() => {
        async function fetchUser() {
            if(id) {
                try {
                    dispatch(showLoader());
                    const response = await axios.get(`${BASE_SERVER_URL}/users/${id}`)
                    setInitialValues({...response.data, password:'****', confirmPassword:'****'});
                    dispatch(hideLoader());
                } catch(error) {
                    dispatch(hideLoader());
                    notifyError("Error while fetching user personal details");
                }
            }
        }
        fetchUser();
    }, [id, dispatch]);
    
    const onSubmit = (values) => {
        setPending(true);
        dispatch(showLoader());
        const baseUrl = `${BASE_SERVER_URL}/users`;
        const url = id? `${baseUrl}/${id}`: `${baseUrl}`;
        const method = id? 'put': 'post';
        const message = id? 'updated' : 'created';
        console.log(values);
        axios({
            method: method,
            url: url,
            data: {
                kind: 'traklead.User',
                userType: 'USER',
                ...values
            }
        })
        .then(response => {
            dispatch(hideLoader());
            setPending(false);
            notifySuccess(`User ${message} successfully`);
            dispatch(fetchDropdownUser());
            setTimeout(() => {
                navigate("/managers/");
            }, 100);
        })
        .catch(error => {
            dispatch(hideLoader());
            setPending(false);
            notifyError(`Error while ${id? 'updating': 'creating'} user! ${error.response.data.message}`);
        });
    }

    const personalDetailValidationSchema = Yup.object({

        email: Yup.string()
            .email('Invalid email address')
            .required('Please enter email'),
        firstName: Yup.string()
             .min(2, 'Minimum should be 2 characters')
             .required('Please enter First Name'),
        lastName: Yup.string()
             .min(2, 'Minimum should be 2 characters')
             .required('Please enter Last Name'),          
        password: id? null : Yup.string()
             .min(8, 'Password minimum length 8 character')
             .required('Please enter password'),
        confirmPassword: id? null : Yup.string()
             .oneOf([Yup.ref('password'), null], 'Confirm Password should be same as Password')
             .required('Please enter confirm password'),     
        roles: Yup.array()        
             .min(1, 'Please select role'),
        status: Yup.string()        
             .required('Please select status'),
    });

    return (
            <div className="tab-pane fade rounded show active px-4">
            
            <h4 className="mb-4">Personal Detail</h4>
            <Formik
                innerRef={formikRef} 
                enableReinitialize={true}
                initialValues={initialValues}
                validationSchema={personalDetailValidationSchema}
                onSubmit={onSubmit}
               
            >
                {
                    ({setFieldValue, values, setFieldTouched, errors, touched}) => {

                        return(

                            <Form>                             
                                    
                                <div className="row"> 
                                    
                                    <div className="col-md-12 mb-2">
                                        <label className="fancy">Email<span className="redstar">*</span></label>
                                        <Field  
                                            type="text" 
                                            className="form-control" 
                                            name="email" 
                                        />  
                                        <ErrorMessage name="email">
                                            {errorMsg => <div className='error'>{errorMsg}</div>}   
                                        </ErrorMessage>                        
                                    </div>                
                                                    
                                    <div className="col-md-12 mb-2">
                                        <label className="fancy">First Name<span className="redstar">*</span></label>
                                        <Field 
                                            type="text" 
                                            className="form-control" 
                                            name="firstName" 
                                        />
                                        <ErrorMessage name="firstName">
                                            {errorMsg => <div className='error'>{errorMsg}</div>}   
                                        </ErrorMessage>                        
                                    </div>

                                    <div className="col-md-12 mb-2">
                                        <label className="fancy">Last Name<span className="redstar">*</span></label>
                                        <Field 
                                            type="text" 
                                            className="form-control" 
                                            name="lastName" 
                                        />
                                        <ErrorMessage name="lastName">
                                            {errorMsg => <div className='error'>{errorMsg}</div>}   
                                        </ErrorMessage>                        
                                    </div>
                                    {id? null: <>
                                        <div className="col-md-12 mb-2">
                                            <label className="fancy">Password<span className="redstar">*</span></label> 
                                            <Field 
                                                type="password" 
                                                className="form-control" 
                                                name="password" 
                                            />                
                                            <ErrorMessage name="password">
                                                {errorMsg => <div className='error'>{errorMsg}</div>}   
                                            </ErrorMessage>                            
                                            <p className="form-help m-0 mt-1">Password minimum length 8 character.</p>
                                        </div>
                    
                                        <div className="col-md-12 mb-2">
                                            <label className="fancy">Confirm Password<span className="redstar">*</span></label> 
                                            <Field 
                                                type="password" 
                                                className="form-control" 
                                                name="confirmPassword"                                                    
                                            /> 
                                            <ErrorMessage name="confirmPassword">
                                                {errorMsg => <div className='error'>{errorMsg}</div>}   
                                            </ErrorMessage>
                                            <p className="form-help m-0 mt-1">Confirm Password same as Password.</p>
                                        </div>
                                    </>}
                                                        
                                    <div className="col-md-12 mb-2">
                                        <label className="fancy">Role<span className="redstar">*</span></label>
                                        <MultiSelectComponent 
                                            options={userRoles} 
                                            name="roles"
                                            value={values.roles}
                                            onChange={setFieldValue}
                                            onBlur={setFieldTouched}
                                            error={errors.roles}
                                            touched={touched.roles}/>
                                        </div>
                
                                    <div className="col-md-12 mb-2">
                                        <label className="fancy">Status<span className="redstar">*</span></label>
                                        <SelectComponent 
                                            options={[
                                                {value: '', label: 'Select Status'},
                                                {value: 'ACTIVE', label: 'Active'},
                                                {value: 'INACTIVE', label: 'Inactive'},
                                                {value: 'PENDING', label: 'Pending'},
                                            ]} 
                                            name="status"
                                            value={values.status}
                                            onChange={setFieldValue}
                                            onBlur={setFieldTouched}
                                            error={errors.status}
                                            touched={touched.status}/>
                                    </div>               
                                    
                
                                </div>
                
                                <div className="row mt-4">
                                    <div className="col-md-12 text-right">
                                        <button disabled={pending} type="submit" className="btn-info btn-save mr-2">{id? 'Update' : 'Create'}</button>                   
                                    </div>
                                </div> 
                
                            </Form>
                        )
                    }
                }
            </Formik>
            

        </div> 
    )
}

export default PersonalDetail
