import styled from "styled-components";

export const FormWrapper = styled.div`

    .card{
        border-radius: 2px;
        background: #fff;
                
        .card-header{
            background: #fff;
            border-top-left-radius: 20px;
            border-top-right-radius: 20px;
            border-bottom-right-radius: 0;
            border-bottom-left-radius: 0;            

            .btn-info {
                color: #fff;
                background-color: #1b74f7;
                border-color: #17a2b8;
                border: none;
                font-size: 12px;
                padding: 6px 12px;
                border-radius: 2px;
            }
                       
        }

        .card-body{ 

            .form-control{
                height: 35px;
                border-radius: 2px;
                font-size: 13px;
            }
            .fancy{
                font-size: 13px;
                font-weight: 600;
            }
            .redstar{
                color:red;
            }
            .heading {
                font-size: 14px;
                font-weight: 600;
                color: #303030;
            }
        }
    }

    .backto{
        margin-bottom: 15px;
            
        a{
            font-size: 20px;
            color: #222;
        }
    }

    ul{

        &.configNav{

            padding: 0 0;
            list-style: none;

            li{
                background: #fff;
                border-radius: 5px;
                margin-bottom: 12px;

                a{
                    display: block;
                    padding: 6px 6px;
                    border-radius: 4px;
                    background: #fff;
                    font-size: 13px;
                    text-decoration: none;

                    &.active {
                        background: #666cff;
                        color: #fff;
                    }
                }
            }
        }
    }

`