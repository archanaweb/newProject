import styled from "styled-components";

export const PublisherList = styled.div`
.list_box {
    border: none;
    // box-shadow: 0px 2px 12px #c4c4c44a;
}
.main-content{
    background: #ececec;
}
.statusInactive {
    bbackground: #fafafa;
    padding: 4px 8px;
    border-radius: 4px;
    color: #fa8c16;
    font-size: 10px;
    min-width: 70px;
    font-weight: 500;
    text-align: center;
    border: 1px solid #ffd591;
}
.statusActive {
    background: #fafafa;
    padding: 4px 8px;
    border-radius: 4px;
    color: #52c41a;
    font-size: 10px;
    min-width: 70px;
    font-weight: 500;
    text-align: center;
    border: 1px solid #b7eb8f;
}

    .topFilter {
        display: block;
        flex-wrap: nowrap;
        padding: 10px;
        background: #fff;
        border-radius: 4px 4px 0 0;
        border-bottom: 1px solid #ddd;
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
        // background: #5373d1;
        border: none;
        color: #6e707e;
        transition: background .4s ease-in-out;
        -webkit-box-shadow: 0 0 0 0.2rem transparent;
        -moz-box-shadow: 0 0 0 .2rem transparent;
        z-index: 2;
        font-size: 13px;
        line-height: 20px;
        border-radius: 2px;
        padding: 9px;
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
    .search_btn {
        display: flex;
        height: 35px;
        align-items: center;
        border: 1px solid #d2d4d9;
        border-radius: 4px;
        width: auto;
        user-select: none;
        cursor: pointer;
        background: #fff;
      
        span{
          font-weight: 400;
          color: #788196;
          font-size: 13px;
          line-height: 15px;
          margin-right: 5px;
          flex: 0 1 auto;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 140px;
        }
        i{
            color: #4c7ec;
            background: #f1f2f5;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
      }
      .searchInput input {
        border: 1px solid #d2d4d9;
        border-radius: 4px;
        display: flex;
        height: 35px;
        padding: 0 15px 0 6px;
        width: 180px;
      }
      .searchInput input::placeholder {
        font-size: 13px;
        font-weight: 400;
        color: #788196;
    }
      .searchInput input:focus {
        border: 1px solid #d2d4d9;
        outline: none
    }
    .selectAction{
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 4px;
        padding: 4px 11px;
        background: #39495C;
        transition: all .3s;
        transform-origin: top;
         p{
            font-size: 13px
         }
    }
    .actionOption {
        font-size: 13px;
        font-weight: bold;
        cursor:pointer
    }
    .actionOption i {
        opacity: .7;
    }

`