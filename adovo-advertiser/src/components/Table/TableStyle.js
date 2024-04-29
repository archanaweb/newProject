import styled from "styled-components";

export const TableWrapper = styled.div`  

    .managerStag{
        padding: 5px 0px;
        border-radius: 100px;
    }
    
    .managerStag img{
        width: 25px;
        border-radius: 50px;
    }    
       
    .table{
        margin-bottom: 0;
    }
    
    .table tr{
        border-bottom: 1px solid #eee;
    }
    
    .table tr:hover{
        background: #d7d7d7 ! important;
        cursor: pointer;
    }
    
    .isChecked {
      background: #d7d7d7 ! important;
      color: #67708b ! important;
    }
    
    .table tr.isChecked td{
        color: #67708b ! important;
    }
    
    .table tr.isChecked td a{
        color: #67708b;
    }
    
    .table tr th{
        font-size: 12px;
        color: #f8f8f8;
        background: #67708b;   
        padding: 5px 10px;
        border-left: 1px solid #f3f3f3;
        font-weight: 200;
    }
    
    .table tr:nth-child(even){
        background: #f3f3f3;
        color: #363636;
    }
    
    .table tr:nth-child(even) td{   
        color: #363636;
    }
    
    .table tr td{
        font-size: .75rem;
        font-weight: 400;
        color: #363636;
        vertical-align: middle;
        white-space: nowrap;
        padding: 6px 10px;
        border-left: 1px solid #f3f3f3;
    }
    
    .table tbody:before {
        content: "-";
        display: block;
        line-height: 5px;
        color: transparent;
    }
    
    .table tr td .nav-link{
        padding: 0;
    }
    
    .table td, .table th{
        padding: 0.5rem;
    }
    
    .table tr td a{
        color: #363636;
    }
    
    .table tr td .dropdown-menu {
        box-shadow: 0 2px 4px rgb(15 34 58 / 12%);
        border: none;
    }
    
    .table tr td .dropdown-menu .dropdown-item {
        display: block;
        width: 100%;
        padding: 0.35rem 1.5rem;
        clear: both;
        font-size: 12px;
        color: #5a5a59;
        font-weight: 600;
    }
    
    .table tr td p i{
        font-size: 10px;
        margin-right: 2px;
    }

    

`
export const TablePaginate = styled.div` 
    padding: 4px 0 4px;

    .totalResult p {
        font-size: 12px;
        color: #2e4887;
    }

    button{
        padding: 5px 8px;
        color: #2e4887;
        font-size: 12px;
        position: relative;
        margin-left: 0;
        line-height: 1.25;
        background-color: #fff;
        border: 1px solid #dee2e6;
        height: 28px;
        width: 40px;
    }

    .pageIndex{
        padding: 4px 10px;
        color: #2e4887;
        text-align: center;
        font-size: 12px;
        position: relative;
        margin: 0 4px;
        top: -1px;
        line-height: 1.25;
        background-color: #fff;
        border: 1px solid #dee2e6;
        height: 28px;
        min-width: 40px;
        display: inline-block;
    }

    .goToPage{
        font-size:12px;
        margin-left: 5px;
    }

    .goToPage input{
        width: 100px;
        padding: 5px 8px;
        color: #2e4887;
        font-size: 12px;
        position: relative;
        margin-left: -1px;
        line-height: 1.25;
        background-color: #fff;
        border: 1px solid #dee2e6;
        height: 30px;
    }

    select{
        padding: 5px 8px;
        color: #2e4887;
        font-size: 12px;
        position: relative;
        margin-left: -1px;
        line-height: 1.25;
        background-color: #fff;
        border: 1px solid #dee2e6;
        height: 30px;
    }

    input:focus, select:focus{
        outline:none;
    }

`
