import styled from "styled-components";

export const LoginSection = styled.div`
    background-color: #fff;
    font-size: 14px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    min-height: 100vh;

    .logo {
        -webkit-box-sizing: border-box;
        box-sizing: border-box;
        top: 10px;
        left: 15px;
        position: absolute;
        z-index: 222222;
    }

    .logo .logo-img {
        position: relative;
    }

    .left-body{
        height: 100vh;

        .form-body{ 
       
            max-width: 400px;
            width: 100%;
            margin: 0 auto;    
            
            .login-header{
                font-size: 20px;
                color: #1e3d73;
                font-weight: bold;
            }
    
            .form-group{
                margin-bottom: 2px;
    
                .fancy{
                    position: relative;
                    top: 18px;
                    background: #fff;
                    left: 6px;
                    padding: 0 5px;
                    font-size: 13px;
                    color: #1e3d73;
                    font-weight: 700;
                }
    
                .form-control{
                    padding: 0 10px;
                    height: 40px;
                    border-radius: 2px;
                    font-size: 12px;
                    font-weight: 600;
                    color: #222;

                    &:focus {
                        color: #222;
                        background-color: #fff;
                        border-color: #1e3d73;
                        outline: 0;
                        box-shadow:none;
                    }
                }
            } 

            a.forgotPass{
                color: #d78600;
                font-weight: bold;
                text-decoration: underline;
            }
            
            .btn-primary {
                color: #fff;
                background-color: #1e3d73;
                border-color: #1e3d73;
                border-radius: 2px;
            }
        } 

    }       

    .bg-banner{
        background: #1e3d73;
        height: 100%;
    }
    
    @media screen and (min-width: 997px) {
              
    }
    
    @media screen and (max-width: 320px) {
        
    }
`

export const InvalidFeedback = styled.div`
    width: 100%;
    margin-top: 0.25rem;
    font-size: 90%;
    color: #dc3545;
`

