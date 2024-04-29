import styled from "styled-components";

export const ReportWrapper = styled.div`

    .card{

        .card-body{

            .topFilter{
                display: block;
                flex-wrap: nowrap;
                padding: 6px 8px;
                background: #fff;

            }

            .form-control{
            }

            .selectConrol{
                padding: 4px 0;
                cursor: pointer;
                font-size: 13px;
                color: #6e707e;
                height: 32px;
                border-radius: 2px;
                width: 110px;
                margin-right: 8px;
            }

            .absControl {
                position: absolute;
                right: 0;
                top: 12px;
            }

            .btn-export{
                background: #1d76f9;
                color: #fff;
                padding: 4px 6px;
                font-size: 13px;
                border-radius: 2px;
            }

            .SelectFilter{

                .form-check-inline {
                    font-size: 12px;

                    label{                        
                        
                        input {
                            position: absolute;
                            top: -20px;
                        }

                        span {
                            text-align: center;
                            display: block;
                            border-radius: 4px;
                            font-size: 12px;
                            padding: 7px 12px;
                            cursor: pointer;
                            color: #bfbfbf;
                        }
                    }
                }
            }

        }
    }
    
       
    

    .btn-link {
        background: #fff;
        border: 1px solid #d7dce6;
        color: #6e707e;
        transition: background .4s ease-in-out;
        -webkit-box-shadow: 0 0 0 0.2rem transparent;
        -moz-box-shadow: 0 0 0 .2rem transparent;
        z-index: 2;
        font-size: 13px;
        line-height: 20px;
        border-radius: 2px;
        padding: 6px 8px 6px;
        font-weight: 500;
        text-decoration: none;
    }

    .btnBulk {
        background: transparent;
        border: none;
        color: #2e4887;
        font-size: 13px;
        line-height: 20px;
        border-radius: 2px;
        padding: 4px 10px;
    } 

    button.btnBulk:disabled{
        color: #d5d5d5;
    }
    
    .react-loading-skeleton{
        margin-bottom: 12px;
        line-height: 2;
    }
`