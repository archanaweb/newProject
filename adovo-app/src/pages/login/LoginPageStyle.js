import styled from "styled-components";

export const LoginSection = styled.div`
    background-color: #f9e4e4;
    font-size: 14px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    min-height: 100vh;

    .left-body{
        height: 100vh;

        .form-body{        
              
            max-width: 400px;
            width: 100%;
            margin: 0 auto;
            border-radius: 10px;
            background-color: #fff;
            -webkit-box-shadow: 0 6px 15px rgb(0 0 0 / 16%);
            box-shadow: 0 6px 15px rgb(0 0 0 / 16%);
            position: relative;
            padding: 28px 35px;
            
            .login-header{
                font-size: 20px;
                color: #1e3d73;
                font-weight: bold;
                margin-bottom: 12px;
                text-align: center;
            }

            .headingTitle{
                text-align: center;
            }
    
            .form-group{
                margin-bottom: 12px;    
                    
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
                color: #20201f;
                text-decoration: underline;
                font-size: 13px;
            }
            
            .btn-primary {
                color: #fff;
                background-color: #1e3d73;
                border-color: #1e3d73;
                border-radius: 5px;
            }

            .followUs{
                margin: 30px 0 -22px;

                span{
                    position: relative;
                    top: -29px;
                    background: #fff;
                    padding: 0 15px;
                }
            }
        } 

        .copyright{
            width:100%;
            font-size: 13px;
            
            a{
                color: #1e3d73;
                font-weight: 700;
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

