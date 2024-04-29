import styled from "styled-components";

export const DetailWrapper = styled.div`

    .card{
        
        .card-header{
            border-bottom: 1px solid #eee;
            padding: 10px 10px;	

            .card-title{
                font-size: 15px;
                color: #1e3d73;
                font-weight: 600;
            }
            .postbackDesc{
                font-size: 12px;
                margin: 0;
            }
        }

        .card-body{
            min-height: 100px;

            p{
                font-size: 13px;
            }
        }

        .btn-link{

            i{
                font-size: 14px;
            }
        }

    }
    
    .editWrap{
        position: absolute;
        right: 5px;
        top: -20px;

        .btn-link{
            font-size: 12px;
            padding: 4px 6px;

            &.yellowLink{
                background: #1e3d73;
                color: #fff;
                border: none;
                border-radius: 4px;
                padding: 4px 13px;
            }

            &.greenLink{
                background: #62cb31;               
                color: #fff;
                border: none;
                border-radius: 4px;
                padding: 4px 13px;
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

    .DetailCard{
        border-bottom: none;
        padding: 0px;

        .table{
            border-bottom: none;
            padding: 4px 10px;
            font-size: 12px;
            
            thead{
                border-bottom: none;
                padding: 4px 10px;
                font-size: 12px;

                th{
                    border-bottom: none;
                    padding: 4px 10px;
                    font-size: 12px;
                }
            }

            tbody{

                tr{
                   
                    td{
                        padding: 4px 10px;
                        font-size: 13px;

                        .key{
                            font-weight: bold;
                        }

                        .value{

                        }

                        &.keyCol{
                            width: 100px;
                        }
                    }
                }

            }

        }
    }
    
    
    .profile-info-value{
        color: #6c6c6c;
    }
    
    .description-tabs{
        padding: 0 10px;
        margin-bottom: 15px;
    }

    .description-tabs .nav-tabs .nav-item .nav-link{
        border: 1px solid #ededed;
        border-radius: 0;
        margin-right: 10px;
        color: #646464;
        font-size: 13px;
    }
    
    .description-tabs .nav-tabs .nav-item .nav-link.active{
        background: #ededed;
        border-bottom: 5px solid #ededed;
    }
    
    .description-tabs .tab-content>.tab-pane{
        border: 1px solid #eee;
        background: #ededed;
        padding: 10px 6px 8px;
        font-size: 13px;
        color: #606060;
    }
    
    .cardTab{
        padding: 0 0;
    }
    
    .cardTab.description-tabs .nav-tabs{
        border-bottom: none;
    }
    
    .cardTab.description-tabs .tab-content>.tab-pane{
        background: #fff;
        border: none;
        padding: 0 0;
    }
    
    .cardTab.description-tabs .nav-tabs .nav-item .nav-link{
    
    }
    
    .cardTab.description-tabs .nav-tabs .nav-item .nav-link.active{
        border-bottom: none;
    }
    
    .cardTab .table td, .cardTab .table th{
        padding: 0.35rem;
    }

    .author{
        padding: 5px 15px 10px;
        border-top: 1px solid #ddd;
        margin: 0;
    }

    .font-12{
        font-size: 12px;
    }
    
    .fancy{
        font-size: 13px;
    }
    
    .GeneratedUrl {
        font-size: 12px;
        background: #f3f5f8;
        padding: 12px 12px 12px;
        border-radius: 5px;
        min-height: 40px;
        margin-bottom: 10px;
    }
    
    #postback_url {
        display: inline-block;
        width: 90%;
    }
    
    .actionCopy .actionIcon {
        float: right;
        cursor: pointer;
    }
    
    .btn-Save{
        background: #007bff;
        color: #fff;
        border: 1px solid #007bff;
        padding: 7px 8px;
        border-radius: 2px;
        font-size: 13px;
    }
    
    #selectAffiliate {
        border: 1px solid #ddd;
        font-size: 13px;
        color: #6c757d;
        padding: 12px 6px;
        width: 100%;
        border-radius: 2px;
    }

    .defaultTab .card-body{
        padding: 0 15px;
    }
    
    .defaultTab .nav-link{
        color: #555;
        font-size: 13px;
    }

    .title{
        font-size: 14px;
    }


`