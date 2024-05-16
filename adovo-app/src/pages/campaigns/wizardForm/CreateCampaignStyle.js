import styled from "styled-components";

export const WizardFormWrapper = styled.div`
    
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
        font-size: 22px;
        color: #222;
        font-weight: bold;
    }

    label.fancy{
        font-size: 13px;
        font-weight: 600;
    }
    label.tab{
        display: flex;
        justify-content: start;
        align-items: center;
        gap: 12px;
    }
    label.tab span {
        border: 1px solid #a7a7a7;
        padding: 6px 12px;
        border-radius: 4px;
    }
    label.tab span.editorActive {
        background: #7c7c7c;
        color: #fff;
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
    .top-tabs{
        border-bottom: 1px solid #d3d3d3;]
        height: 70px;
        width: 100%;
        background: #fff;
        z-index: 999;
        padding-top: 20px;
        box-shadow: 0 0px 4px #34343445;
        padding-left: 15px;
    }
    .top-tabs.fixed-tab {
        position: fixed;
        top: 0;
    }
    .stepItem{
        opacity: .5;
        display: flex;
        justify-content: center;
        cursor: pointer;
        align-items: center;
        gap: 10px;
    }
    .stepItem span{
        color: #343434;
        opacity: 1;
        font-size: 14px;
        padding: 6px 8px;
        border-radius: 4px;
        border: 1px solid #ddd;
    }
    .stepItem.active{
        opacity: .6;
    }
    .stepItem.active span{
        padding: 6px 8px;
        border-radius: 4px;
        border: 1px solid;
        color: #0d6efd;
    }
    .stepItem i {
        font-size: 28px;
        padding: 4px;
        border: 2px solid #fff;
        border-radius: 50%;
        height: 60px;
        width: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .stepProgress {
        height: 2px;
        width: 100px;
        background: #fff;
        border-radius: 20px;
        opacity: .9;
        margin: 10px 0;
    }
    .form-heading{
        color: #474747;
        font-size: 20px;
    }
    .form-container{
        background: #eee;
        padding: 20px;
    }
    .fileUpload input{display:none}
    .fileUpload {
        padding: .7rem 1.5rem;
        background: transparent;
        // box-shadow: 2px 2px 2px #aaa;
        font: 1em Arial, sans-serif;
        color: #5f5f5f;
        position: relative;
        cursor: pointer;
        user-select: none;
        -moz-user-select: none;
        -webkit-user-select: none;
        -ms-user-select: none;
        border: 1px solid #8f8f8f;
        border-radius: 4px;
        height: auto;
        width: 100%;
        text-align: center;
        vertical-align: middle;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
    }
    .fileUpload i{
        font-size: 30px;
        margin-bottom: 5px;
        color: #5373d1;
    }
    .fileUpload:active{
        top:2px; 
        box-shadow:none;
       }
       .stepsWrap{
        position: sticky;
        top: 0;
        border-radius: 14px;
       }
       .form-sticky{
        padding: 10px;
        background: #fff;
        width: 75%;
        margin: auto;
        border-radius: 4px;
        box-shadow: 0 2px 4px 0 #3434343d;
       }
       .time-enable .switch {
        display: inline-block;
      }
      
      .time-enable .switch input {
        display: none;
      }
      
      .time-enable .switch label {
        display: block;
        width: 54px;
        height: 24px;
        padding: 2px;
        border-radius: 15px;
        border: 2px solid #343434;
        cursor: pointer;
        transition: 0.3s;
      }
      
      .time-enable .switch label::after {
        content: "";
        display: inherit;
        width: 16px;
        height: 16px;
        border-radius: 12px;
        background: #343434;
        transition: 0.3s;
      }
      
      .time-enable .switch input:checked ~ label {
        border-color: #5373d1;
        background-color: #5373d1
      }
      
      .time-enable .switch input:checked ~ label::after {
        translate: 29px 0;
        background: #fff;
      }
      .text-white {
        color: #fff !important;
      }
      .ck-editor__main .ck.ck-content{
        height: 150px;
      }
      .tp_inputWrapper{
        border: 1px solid #959595;
        border-radius: 3px;
        background: #fff;
      }
      input.tp_inputBox{
        padding: 8px 8px;
        width: 125px;
        font-size: .9rem;
      }
      .progressStep {
        background: #a3a3a3;
        height: 3px;
        width: 90px;
        border-radius: 12px;
      }
      .timePickerNew{
        position: relative;
      }
      .rc-time-picker input {
        border-radius: 6px;
        border: 1.3px solid #a5a7a9;
        font-size: 13px;
        min-height: 38px;
      }
      .timePickerNew i{
        position: absolute;
        right: 10px;
        top: 10px;
        font-size: 12px;
      }
`