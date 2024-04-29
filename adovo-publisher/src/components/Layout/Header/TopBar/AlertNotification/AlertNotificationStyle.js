import styled from "styled-components";

export const NotifyBar = styled.div`
    box-sizing: border-box;
    height: 18px;
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    background: radial-gradient(circle, #67708b 0%, #67708b 707px, #ffffff 1280px);
    white-space: nowrap;
    
    p { 
      position: relative;
      text-align: center;
      width: inherit;
      top: 1px;
      z-index: 2222;
      background: #67708b;
      color: #fff;
      font-size: 12px;
      padding: 10px 0 6px;
    }    
`