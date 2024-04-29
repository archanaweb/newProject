import styled from "styled-components";

export const AffiliateBox = styled.div`
   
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

    .navbar-search {
        border-left: 1px solid #e2e2e2;
    }

    .navbar-search .form-control {
        background: transparent;
        border: none ! important;
        border-radius: 0;
    }

    .earning-info .inner {
        display: flex;
        align-items: center;
        overflow: hidden;
    }

    .navbar-search input {
        background: #ebedf0;
        font-size: 13px;
        padding: 8px 10px;
        height: 40px;
    }

    .earning-info .btn-secondary:not(:disabled):not(.disabled).active {
        background: #fff;
        border: none;
        color: #45484f;
        border-radius: 4px;
    }

    .earning-info .btn-secondary {
        margin-right: 2px;
        border-radius: 4px;
        background: #ebedf0;
        color: #757575;
        border: none;
        font-size: 13px;
        min-width: 88px;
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
    
    .bg-soft-danger {
        color: #f46a6a;
        background-color: rgba(244,106,106,.25);
    }
    
    .bg-soft-success {
        color: #34c38f;
        background-color: rgba(52,195,143,.25);
    }
    
    .bg-soft-info {
        color: #50a5f1;
        background-color: rgba(80,165,241,.25);
    }
    
    .bg-soft-warning {
        color: #f1b44c;
        background-color: rgba(241,180,76,.25);
    }

`

