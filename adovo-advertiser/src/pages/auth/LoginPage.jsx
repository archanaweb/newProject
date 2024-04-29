import React, {useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import {Navigate} from "react-router-dom";
import { useFormik } from "formik";
import {LoginSection, InvalidFeedback} from "./LoginPageStyle";
import { doLoginRequest } from "../../redux/reducers/auth/loginSlice";


const LoginPage  = () => {

    const authenticated = useSelector(state => state.login.authenticated);
    const error = useSelector(state => state.login.error);
    const dispatch = useDispatch();

    const formik = useFormik({
        initialValues: {
            email: '',
            password: ''
        }, 
        onSubmit: values => {
            dispatch(doLoginRequest({
                userType: 'ADVERTISER',
                email: values.email,
                password: values.password
            }));
        },
        validate: values => {
            let errors = {}
            
            if(!values.email) {
                errors.email = "Email is required"
            } else if(!/^(?=.{1,64}@)[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+)*@[^-][A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*(\.[A-Za-z]{2,})$/i.test(values.email)){
                errors.email = "Email is invalid"
            }

            if(!values.password) {
                errors.password = "Password is required"
            }
            return errors;
        }
    });

    if(authenticated) {
        return <Navigate to={{ pathname: '/' }}/>
    }

    return (
        <LoginSection className="h-100 login-container">
            
            <div className="logo">
                <a target="_blank" href="https://voluum.com/?_ga=2.156447090.873591805.1640084774-1072300506.1640084774">
                    <div className="logo-img voluum">
                        <img src="https://panel.voluum.com/login/img/logo.a55f50e6.svg"/>
                    </div>
                </a>
            </div>
            
            <div className="container-fluid p-0">
                <div className="row">
                    <div className="col-md-4">
                        <div className="bg-banner">

                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="left-body d-flex align-content-center flex-wrap">
                            <div className="form-body">
                                <div className="login-header"> Welcome, please sign in! </div>
                                <form onSubmit={formik.handleSubmit}>
                                    <div className="form-group">
                                        <label className="fancy" htmlFor="email">E-Mail Address</label>
                                        <input id="email" className="form-control" name="email" onChange={formik.handleChange} value={formik.values.email} />
                                        {formik.errors.email ? <InvalidFeedback>{formik.errors.email}</InvalidFeedback> : null}
                                    </div>

                                    <div className="form-group">
                                        <label className="fancy" htmlFor="password">Password</label>
                                        <input id="password" type="password" className="form-control" name="password" onChange={formik.handleChange} value={formik.values.password}  data-eye />
                                        {formik.errors.password ? <InvalidFeedback>{formik.errors.password}</InvalidFeedback> : null}
                                    </div>

                                    {error? <InvalidFeedback>{error}</InvalidFeedback> : null}                                    

                                    <div className="form-group mt-4">
                                        <button type="submit" className="btn btn-primary btn-block">
                                            Login
                                        </button>
                                    </div>

                                    <div className="mt-4 text-center">
                                        <a className="forgotPass" href="#">Forgot your password?</a>
                                    </div>
                                </form> 
                            </div>
                        </div> 
                    </div>
                    
                </div>
            </div>

                       
        </LoginSection>
    );
} 

export default LoginPage;