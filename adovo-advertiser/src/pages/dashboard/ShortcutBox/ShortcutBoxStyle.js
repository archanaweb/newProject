import styled from "styled-components";

export const Shortcut = styled.div`
   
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

`

