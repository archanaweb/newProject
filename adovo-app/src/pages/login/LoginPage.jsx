import React from "react";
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
                userType: 'USER',
                email: values.email,
                password: values.password,
            }));
        },
        validate: values => {
            let errors = {}
            
            if(!values.email) {
                errors.email = "This field is mandatory"
            } else if(!/^(?=.{1,64}@)[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+)*@[^-][A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*(\.[A-Za-z]{2,})$/i.test(values.email)){
                errors.email = "Invalid Email address"
            }
            
            if(!values.password) {
                errors.password = "This field is mandatory"
            }
            return errors;
        }
    });

    if(authenticated) {
        return <Navigate to={{ pathname: '/' }}/>
    }

    return (
        <LoginSection className="h-100 login-container">             
            <div className="container-fluid p-0">
                <div className="row">
                    <div className="col-md-12">
                        <div className="left-body d-flex align-content-center flex-wrap">
                            <div className="form-body">
                                <div className="login-header">Login to account</div>
                                <p className="headingTitle">Hey, Enter your details to get sing in to your account</p>
                                <form onSubmit={formik.handleSubmit}>
                                    <div className="form-group">                                        
                                        <input id="email" className="form-control" name="email" placeholder="E-Mail" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email} />
                                        {formik.touched.email && formik.errors.email ? <InvalidFeedback>{formik.errors.email}</InvalidFeedback> : null}
                                    </div>

                                    <div className="form-group">                                        
                                        <input id="password" type="password" className="form-control" name="password" placeholder="Password" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.password}  data-eye />
                                        {formik.touched.password && formik.errors.password ? <InvalidFeedback>{formik.errors.password}</InvalidFeedback> : null}
                                    </div>

                                    {error? <InvalidFeedback>{error}</InvalidFeedback> : null}      

                                    <div className="mt-2 text-left">
                                        <a className="forgotPass" href="#">Forgot your password?</a>
                                    </div>

                                    <div className="form-group mt-4">
                                        <button type="submit" className="btn btn-primary btn-block">
                                            Sign In
                                        </button>
                                    </div>

                                    <div className="text-center followUs">
                                        <hr/>
                                        <span>Or</span>
                                    </div>

                                    <div className="mt-2 text-center">
                                        Don't have an account? <a className="forgotPass" href="#">Signup Now?</a>
                                    </div>
                                    
                                </form> 
                            </div>
                            <div className="mt-4 text-center copyright">
                                © Traklead {new Date().getFullYear()} | <a className="" href="#">Privacy Policy?</a>
                            </div>
                        </div> 
                    </div>
                    
                </div>
            </div>
        </LoginSection>
    );
} 

export default LoginPage;