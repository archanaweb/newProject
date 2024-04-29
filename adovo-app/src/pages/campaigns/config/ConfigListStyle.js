import styled from "styled-components";

export const ListWrapper = styled.div`

    .card{
        background: #fff;
                
        .card-header{
            background: #fff;
            padding: 0;
            border-top-left-radius: 20px;
            border-top-right-radius: 20px;
            border-bottom-right-radius: 0;
            border-bottom-left-radius: 0;

            .topNav {
                padding: 15px 18px;
                border-bottom: 1.5px solid #ebebeb;

                .heading {
                    font-size: 14px;
                    color: #222;
                    font-weight: 500;
                }

            }

            .topFilter {
                display: block;
                flex-wrap: nowrap;
                padding: 10px 18px;
                background: #fff;
                position: relative;

                span {
                    font-size: 13px;
                    margin-right: 2px;

                    &.totalResult {
                        font-style: normal;
                        border-right: 1px solid #ddd;
                        padding-right: 5px;
                    }
                }
            }
            
        }

        .card-body{            
            padding: 8px 10px 0;

            .table{

                tr{

                    th{
                        border-bottom: 1px solid #dee2e6;
                        font-size: 12px;
                        font-weight: 600;
                        color: #000;
                        border-top: none;
                        padding: 14px 8px;
                    }

                    td{
                        font-size: 13px;
                        color: #222;
                        vertical-align: middle;
                        padding: 12px 8px;
                        white-space: nowrap;        
                    }
                }
            }
            
            p{
                font-size: 13px;
                font-weight: 500;
            }

            .form-control{
                height: 35px;
                border-radius: 2px;
                font-size: 13px;
            }

            .activeBadge {
                color: rgb(114,225,40);
                background-color: rgba(114,225,40,0.12);
                padding: 4px 15px;
                border-radius: 30px;
                font-size: 12px;
            }

            .inactiveBadge {
                color: rgb(185 2 2);
                background-color: rgb(161 0 59 / 12%);
                padding: 4px 15px;
                border-radius: 30px;
                font-size: 12px;
            }
        }
    }

    .colorPrimary{
        color: #007bff;
    }

    .btn-link{
        background: #fff;
        border: 1px solid #ddd;
        padding: 6px 8px;
        border-radius: 2px;
        font-size: 12px;
        -webkit-text-decoration: none;
        text-decoration: none;
        color: #222;
        font-weight: 600;

        span{

            i{
                font-weight: 800;
                font-size: 15px;
                position: relative;
                top: 1px;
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