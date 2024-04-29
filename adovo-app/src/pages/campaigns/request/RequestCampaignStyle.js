import styled from "styled-components";

export const Campaigns = styled.div`
    
    .topFilter {
        display: block;
        flex-wrap: nowrap;
        padding: 6px 8px;
        background: #fff;
    }

    .topFilter .form-control.selectConrol{
        padding: 4px 0;
        cursor: pointer;
        font-size: 13px;
        color: #6e707e;
        height: 28px;
        border-radius: 2px;
        width: 110px;
        margin-right: 8px;
    }
    .content .selectize-input{
        border: 1px solid #ededed;
        color: #6e707e;
        font-size: 12px;
        padding: 4px 8px;
    }

    .content .selectize-control.plugin-remove_button .remove-single{
        right: 7px;
        top: -4px;
        font-size: 20px;      
        text-decoration: none;
    }

    .content .topFilter form.SearchForm .selectize-control, .content .topFilter .selectize-input{
        height: auto;     
        top: auto;
    }

    {* *}

    form.ClickForm {
        display: block;
        flex-wrap: wrap;
        border: 1px solid #ced4da;
        border-radius: 2px;
        top: 0px;
        padding: 1px 4px;
        position: relative;
    }

    form.ClickForm [type="search"] {
        border: none;
        width: 85%;
        background: #fff;
        float: left;
        height: 24px;
        font-size: 12px;
        padding: 0 8px;
    }

    form.ClickForm button {
        border: none;
        font-size: 14px;
        color: #979090;
        background: #fff;
        border-top-left-radius: 0;
        border-top-right-radius: 2px;
        border-bottom-right-radius: 2px;
        border-bottom-left-radius: 0;
        display: inline-block;
        width: 15%;
        height: 20px;
        padding: 1px 0;
        border-left: 1px solid #eee;
    }

    form.ClickForm i {
        top: 3px;
    }

    {**}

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

    .managerStag{
        padding: 5px 0px;
        border-radius: 100px;
    }
    
    .managerStag img{
        width: 25px;
        border-radius: 50px;
    }
    
    .list{
        border: 1px solid #67708b42;
    }
    
    .list .table{
        margin-bottom: 0;
    }
    
    .list .table tr{
        border-bottom: 1px solid #eee;
    }
    
    .list .table tr:hover{
        background: #d7d7d7 ! important;
        cursor: pointer;
    }
    
    .isChecked {
      background: #d7d7d7 ! important;
      color: #67708b ! important;
    }
    
    .list .table tr.isChecked td{
        color: #67708b ! important;
    }
    
    .list .table tr.isChecked td a{
        color: #67708b;
    }
    
    .list .table tr th{
        font-size: 12px;
        color: #f8f8f8;
        background: #67708b;   
        padding: 5px 10px;
        border-left: 1px solid #f3f3f3;
        font-weight: 200;
    }
    
       
    .list .table tr td{
        font-size: .75rem;
        font-weight: 400;
        color: #363636;
        vertical-align: middle;
        white-space: nowrap;
        padding: 6px 10px;
        border-left: 1px solid #f3f3f3;
    }
    
    .list .table tbody:before {
        content: "-";
        display: block;
        line-height: 5px;
        color: transparent;
    }
    
    .list .table tr td .nav-link{
        padding: 0;
    }
    
    .list .table td, .list .table th{
        padding: 0.5rem;
    }
    
    .list .table tr td a{
        color: #363636;
    }
    
    .list .table tr td .dropdown-menu {
        box-shadow: 0 2px 4px rgb(15 34 58 / 12%);
        border: none;
    }
    
    .list .table tr td .dropdown-menu .dropdown-item {
        display: block;
        width: 100%;
        padding: 0.35rem 1.5rem;
        clear: both;
        font-size: 12px;
        color: #5a5a59;
        font-weight: 600;
    }
    
    .list .table tr td p i{
        font-size: 10px;
        margin-right: 2px;
    }

    button.btnBulk:disabled{
        color: #d5d5d5;
    }

    .react-loading-skeleton{
        margin-bottom: 12px;
        line-height: 2;
    }

    .campaignTitle{

    }

    .btn-simple{
        background: transparent;
        border: none;
        font-weight: 600;
    }

    .btn-simple:focus{
        background: transparent;
        background: transparent;
        outline: 1px solid;
        border-radius: 2px;
    }

    .btn-approved{
        color: #029724;
    }

    .btn-declined{
        color: #bf0012;
    }

    .resultStatus{
        border: 1px solid #67708b;
        padding: 4px 8px;
        border-radius: 2px;
    }

`