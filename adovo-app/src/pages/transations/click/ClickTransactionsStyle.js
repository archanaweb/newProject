import styled from "styled-components";

export const ReportWrapper = styled.div`
    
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
        white-space: nowrap;
    }   
    
    .list .table tbody:before {
        content: "-";
        display: block;
        line-height: 5px;
        color: transparent;
    }  

    .btn-blue {
        background: #1d76f9;
        color: #fff;
        padding: 4px 6px;
        font-size: 13px;
        border-radius: 2px;
    }

    button.btnBulk:disabled{
        color: #d5d5d5;
    }

    .react-loading-skeleton{
        margin-bottom: 12px;
        line-height: 2;
    }

`