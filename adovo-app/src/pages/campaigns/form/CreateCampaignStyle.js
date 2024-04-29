import styled from "styled-components";

export const FormWrapper = styled.div`
    
    .nav-pills-custom .nav-link {
        color: #020202;
        background: #ededed;
        position: relative;
    }

    .nav-pills-custom .nav-link.active {
        color: #ffffff;
        background: #282f3a;
    }

    .form-control[readonly] {
        background-color: #ffffff;
        opacity: 1;
    }

    .note-editor.note-airframe .note-editing-area .note-editable, 
    .note-editor.note-frame .note-editing-area .note-editable{
        font-size: 13px;
    }

    /* Add indicator arrow for the active tab */
    @media (min-width: 992px) {
        .nav-pills-custom .nav-link::before {
            content: '';
            display: block;
            border-top: 8px solid transparent;
            border-left: 10px solid #282f3a;
            border-bottom: 8px solid transparent;
            position: absolute;
            top: 50%;
            right: -10px;
            transform: translateY(-50%);
            opacity: 0;
        }
    }

    .nav-pills-custom .nav-link.active::before {
        opacity: 1;
    }

    .tab-content{
        background: #f7f7f7;
        padding: 15px 0;
        min-height: 500px;
    }

    .form-check{
        width: 33%;
        text-transform: capitalize;
        float: left;
    }

    .custom-file{
        height: auto;
    }

    h4{
        font-size: 16px;
        color: #222;
    }

    label.fancy{
        font-size: 13px;
        font-weight: 600;
    }

    .form-control{
        border-radius: 2px;
        font-size: 13px;
        min-height: 38px;
    }

    .help{
        font-size: 11px;
        color: #858796;
        font-weight: 500;
        font-style: italic;
    }

    .selectize-control.plugin-remove_button .remove-single{
        position: absolute;
        right: 27px;
        top: 9px;
        font-size: 18px;
    }

    .btn-info{
        border: none;
        padding: 4px 15px;
        border-radius: 2px;
    }

    .help_status{
        background: #282f3a;
        color: #fff;
        padding: 0 4px;
        line-height: 5px;
        border-radius: 10px;
        font-size: 10px;
        position: relative;
        top: -1px;
        cursor: pointer;
    }

    .btn-postback.btn-info{
        padding: 2px 8px;
        font-size: 13px;
    }

    .addMore{
        color: #fff;
        background-color: #17a2b8;
        border: none;
        width: 25px;
    }

    .removeMore{
        color: #282f3a;
        background-color: #ffffff;
        border: 1px solid #ddd;
        width: 25px;
    }

    .btnAddOS{

    }
    .btn:focus {
        outline: 0;
        box-shadow: none;
    }

    .btn:hover {
        color: #0056b3;
        text-decoration: none;
    }

    .btnAffiliate{
        padding: 5px 7px;
        font-size: 12px;
        border: 1px solid #ddd;
    }

    .capsTable{
        background: #fff;
    }

    .capsTable.table thead th{
        border-bottom: none;
        border: 1px solid #dee2e6;
        vertical-align: middle;
    }

    .capsTable.table tbody td{
        border: 1px solid #dee2e6;
        vertical-align: middle;
    }

    .capsTable.table tbody td .form-control{
        padding: 0 2px;
    }

    .selectWrap{
        width: 26%;
        float: left;
    }

    .AffWrap{
        width: 74%;
        float: left;
    }

    .customSelect{
        padding: 7px 0;
        border: 1px solid #ced4da;
        border-radius: 2px;
        font-size: 13px;
    }

    .multipleDesc .tab-content{
        background: #fff;
        padding: 10px 20px;
        border: 1px solid #ced4da;
    }

    .multipleDesc .nav-link{
        color: #282f3a;
        font-size: 14px;
    }

    .multipleDesc .nav-tabs{
        border-bottom: none;
    }

    .form-help{
        font-size: 11px;
        color: #858796;
        font-weight: 500;
    }
    
    .CategoryWrap span{
        padding: 7px 11px;
        position: absolute;
        top: -5px;
        height: 36px;
        cursor: pointer;
    }

    ul.form-help {
        padding-left: 18px;
        margin-top: 8px;
        margin-bottom: 8px;
        font-style: italic;
    }

    .error {
        font-size: 12px;
        color: #e31515;
        font-weight: bold;
        margin: 5px 0 0;
    }

    .redstar {
        color: red;
    }

    .multipleDesc{

        .react-tabs__tab-list{
            border-bottom: none;
            margin: 0;
        }

        .react-tabs__tab{
            font-size: 13px;
            font-weight: 600;
        }
        
        .react-tabs__tab--selected{
            border-color: #dee2e6 #dee2e6 #fff;
            color: #282f3a;
                
        }

        .react-tabs__tab-panel{
            background: #fff;
            padding: 10px 20px;
            border: 1px solid #ced4da;
        }
    }

    .addFieldWrapper{

        .selectFiledContainer{
            width: calc(100% - 44px);
            float: left;
        }

        .addFiledContainer{
            background: #fff;
            padding: 10px 10px 10px;
            line-height: 14px;
            float: left;
            border: 1px solid #ced4da;
            margin-left: 6px;
            cursor: pointer;
        }
    }

    .btn-blue{
        background: #1d76f9;
        color: #fff;
        padding: 4px 6px;
        font-size: 13px;
        border-radius: 2px;
    }
`