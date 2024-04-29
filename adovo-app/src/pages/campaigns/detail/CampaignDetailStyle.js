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

    }
    
    .offerTitle{
        font-size: 14px;
    }

    .editWrap{
        position: absolute;
        right: 5px;
        top: -15px;
        background: #fff;
        padding: 4px 8px;
        border-radius: 2px;

        .btn-link{
            font-size: 12px;
            padding: 4px 6px;

            &.yellowLink{
                background: #007bff;
                color: #fff;
                border: none;
                border-radius: 2px;
            }

            &.greenLink{
                background: #008b51;
                color: #fff;
                border-radius: 2px;
                border: none;
            }

        }

    } 

    .offerDetailCard{
        
        .table{
            
            thead{
                
                th{
                    border-bottom: none;
                    padding: 10px 10px;
                    font-size: 12px;    
                }
            }

            td{
                padding: 12px 10px;
                border-top: 1px solid #dee2e6;
            }

        }
    }

    
    .profile-info-value{
        color: #6c6c6c;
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
        font-weight: 500;
        color: #4a4a4a;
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

    .btn-link{
        background: #fff;
        border: 1px solid #ddd;
        padding: 4px 8px;
        border-radius: 2px;
        font-size: 12px;
        text-decoration: none;
    }

    .bdrBottom{
        border-bottom: 1px solid #eee;
    }


`