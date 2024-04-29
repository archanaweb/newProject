import styled from "styled-components";

export const DetailWrapper = styled.div`

    &.offerDetail{

        .card{
            
            .card-header{
                border-bottom: 1px solid #eee;
                padding: 10px 10px;	

                .card-title {
                    font-size: 15px;
                    color: rgb(30, 61, 115);
                }

                .postbackDesc {
                    font-size: 12px;
                    margin: 0px;
                }
            }

            .card-body{
                padding: 8px 10px 0;
                
                p{
                    font-size: 13px;
                }

                .form-control{
                    height: 35px;
                    border-radius: 2px;
                    font-size: 13px;
                }
            }
        }

    }
    
    .offerTitle{
        font-size: 14px;
    }

    .editWrap{
        position: absolute;
        right: 5px;
        top: -15px;
        background: #fff;
        padding: 5px 4px;
        border-radius: 2px;
        border-top: 1px solid #ddd;

        a{
            background: #007bff;
            color: #fff;
            padding: 2px 10px;
            border-radius: 2px;
            
            i{

            }
        }

        .btn-simple{
            border: 1px solid #007bff;
            font-size: 13px;
            background: #007bff;
            color: #fff;
            height: 26px;
            line-height: 13px;
            border-radius: 2px;
            position: relative;
            top: -2px;
            margin-right: 12px;
        }
    } 

    .offerDetailCard{
        
        .table{
            
            thead{
                
                th{
                    border-bottom: none;
                    padding: 4px 10px;
                    font-size: 12px;    
                }
            }

            td{
                padding: 4px 10px;
            }

        }
    }

    
    .profile-info-value{
        color: #6c6c6c;
    }

    .description-tabs{        
        padding: 0 10px;
        margin-bottom: 15px;

        .react-tabs__tab{
            border: 1px solid #ededed;
            border-radius: 0;
            margin-right: 10px;
            color: #646464;
            font-size: 13px;
        }

        .react-tabs__tab--selected{
            background: #ededed;
            border-bottom: 5px solid #ededed;
        }

        .react-tabs__tab-panel--selected{
            border: 1px solid #eee;
            background: #ededed;
            padding: 14px 6px 15px;
            font-size: 13px;
            color: #606060;
        }

        .react-tabs__tab-list{
            border-bottom: none;
            margin: 0 0 0px;
            padding: 0;
        }

    }    
    
    .hidden{
        display:none;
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

    .cardTab .table td{

    }

    .cardTab .table th{
        
    }


    .offerDetail .card.cardTab .card-header{

    }

    .offerDetail .card.cardTab .card-body{
        padding: 10px 10px; 
    }

    .author{
        padding: 5px 15px 10px;
        border-top: 1px solid #ddd;
        margin: 0;
    }

    .TrackingLinkCard{

    }

    .TrackingLinkCard{
        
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
        width: 100%;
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
        padding: 8px 6px;
        width: 100%;
        border-radius: 2px;
    }

    .defaultTab{

    }

    .offerDetail .card.defaultTab .card-header{
        border-bottom: none;
    }

    .defaultTab .card-body{
        padding: 0 15px;
    }

    .defaultTab .nav-link{
        color: #555;
        font-size: 13px;
    }

    .colorPrimary{
        color: #007bff;
    }

    .bdrTop{
        border-top: 1px solid #eee;
    }

    .bdrBottom{
        border-bottom: 1px solid #eee;
    }

    .btn-simple{
        border: 1px solid #007bff;
        font-size: 13px;
        background: #007bff;
        color: #fff;
        padding: 4px 8px;
        border-radius: 2px;
    }

    .btn-blue{
        border: 1px solid #007bff;
        font-size: 13px;
        background: #007bff;
        color: #fff;
        padding: 4px 8px;
        border-radius: 2px;
    }

    .modal{

        .modal-body{

            .fancy{
                font-size: 13px;
                color: #121212;
                font-weight: 500;
            }
        }  
    }

     
`