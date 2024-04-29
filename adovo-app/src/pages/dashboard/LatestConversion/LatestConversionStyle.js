import styled from "styled-components";

export const LatestConversionBox = styled.div`
   
    .card{
        border: none;
        box-shadow: 0 2px 4px rgb(15 34 58 / 12%);
        border-radius: 0.25rem !important;
    }
    
    .mb-14{
        margin-bottom: 14px;
    }

    .affiliate-info{
        min-height: 398px;
    }

    .text-xs {
        font-size: .7rem;
    }

    .earning-info {
        background: #ebedf0;
        padding: 0px 4px;
        border-radius: 5px;
        margin-bottom: 12px;
    }

    .activity-feed .maxHeight265 {
        padding: 0 12px;
    }

    .card-title {
        font-size: 16px;
    }

    .avatar-xs {
        height: 2rem;
        width: 2rem;
    }
    
    .topAffiliate .table tr{
        border-top: 1px solid #f5f6f8;
    }

    .filterSelect {
        border: none;
        color: #565656;
        font-size: 13px;
        position: relative;
        float: right;
    }

    .font-size-12 {
        font-size: 12px!important;
    }

    .font-size-13 {
        font-size: 13px!important;
    }

    .maxHeight265 {
        max-height: 338px;
        overflow: scroll;
        margin: 0 5px;
    }

    .fancyScroll{

    }
    
    .fancyScroll::-webkit-scrollbar-track {
        border-radius: 10px;
        background-color: transparent;
    }
    
    .fancyScroll::-webkit-scrollbar-thumb {
      border-radius: 10px;
      background-color: #a2a2a2;
    }
    
    .fancyScroll::-webkit-scrollbar-corner {
      background-color: transparent;
      border-color: transparent;
    }
    
    .fancyScroll::-webkit-scrollbar {
      width: 6px;
      height: 5px;
      background-color: transparent;
    }

    .table-nowrap td, .table-nowrap th {
        white-space: nowrap;
        font-size: 13px;
        color: #6c757d;
    }
    
    .activity-feed .feed-item {
        position: relative;
        padding-bottom: 27px;
        padding-left: 16px;
        border-left: 2px solid #f5f6f8;
        list-style: none;
    }

    .activity-feed .feed-item:after {
        content: "";
        display: block;
        position: absolute;
        top: 4px;
        left: -6px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        border: 2px solid #5b73e8;
        background-color: #fff;
    }

`

