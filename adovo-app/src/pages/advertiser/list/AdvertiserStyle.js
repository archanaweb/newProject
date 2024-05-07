import styled from 'styled-components';

export const AdvertiserList = styled.div`
    
.list_box {
    border: none;
    box-shadow: 0px 2px 12px #c4c4c44a;
}
.statusInactive {
    background: #ff000099;
    padding: 2px 6px;
    border-radius: 6px;
    color: #fff;
    font-size: 11px;
    width:80px;
    font-weight: bold;
}
.statusActive {
    background: #1b641bbd;
    padding: 2px 6px;
    border-radius: 6px;
    color: #fff;
    font-size: 10px;
    width:80px;
    font-weight: bold;
    
}
.btnImport {
    width:80px
}

.statusPending {
    background: #FBB117;
    padding: 2px 6px;
    border-radius: 6px;
    color: #fff;
    font-size: 10px;
    width:80px;
    font-weight: bold;
    
}

    .topFilter {
        display: block;
        flex-wrap: nowrap;
        padding: 6px 0px;
        background: #fff;
        .selectAction[disabled] {
            display: none;
        }
    }

    .topFilter .form-control.selectConrol{
        cursor: pointer;
        font-size: 13px;
        color: #6e707e;
        width: 110px;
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
    // button.btnBulk:disabled{
    //     color: #d5d5d5;
    // }
    
    .react-loading-skeleton{
        margin-bottom: 12px;
        line-height: 2;
    }

    

`;
