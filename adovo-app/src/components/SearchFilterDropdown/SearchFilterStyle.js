import styled from "styled-components";

export const SearchFilter = styled.div`  

    .searchfilterbox{
        display: flex;
        flex-direction: column;
        background: #fff;
        border: 1px solid #d2d4d9;
        box-shadow: 0 14px 15px rgba(0, 0, 0, .05);
        border-radius: 4px;
        width: 240px;
        position: absolute;
        transform: translateY(5px);
        z-index: 9;
    }
    .searchTitle {
        display: flex;
        height: 45px;
        align-items: center;
        border-bottom: 1px solid #d2d4d9;
        user-select: none;
        flex: 0 0 auto;
        justify-content: space-around;
        span{
            font-size: 13px;
            font-weight:bold
        }
        i{
            font-size: 13px;
            font-weight:bold
        }
    }
    .searchInput{
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 15px 20px;
        position: relative;
        ::placeholder {
            font-size: 13px;
            font-weight:bold
        }
        input {
            padding: 0 35px 0 10px;
            font-size: 13px;
            color: #2c2c2c;
            flex: 0 0 auto;
            border: 1px solid #d3d3d3;
            border-radius: 4px;
            height: 35px;
            font-weight: 600;
            width: 100%;
        }

        i{
            position: absolute;
            right: 40px;
            font-size: 14px;
        }
    }
    .searchList {
        padding: 15px 30px;
        display: flex;
        flex-direction: column;
        max-height: 170px;
        overflow-y: auto;
        overflow-x: hidden;
    }
    .listItem {
        display: flex;
        justify-content: start;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;

        p{
            font-size: 13px;
            font-weight:bold;
            color: #343434;
        }
    }
    .filter-btn {
        font-size: 14px;
        border: 1px solid #ddd;
        padding: 4px 24px;
        border-radius: 5px;
        font-weight: bold;
    }
    .apply-btn{
        background: #5373d1;
        color: #fff;
        border:none
    }
`
