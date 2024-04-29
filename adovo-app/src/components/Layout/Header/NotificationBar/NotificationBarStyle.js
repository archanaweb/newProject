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

export const NotchArrowLeft = styled.div`
    box-sizing: border-box;
    right: -31px;
    z-index: 555;
    width: 0px;
    height: 0px;
    bottom: -1px;
    position: absolute;
    border-bottom: 8px solid white;
    border-right: 16px solid transparent;
    z-index: 99999;
`

export const NotchArrowRight = styled.div`
    box-sizing: border-box;
    width: 0px;
    height: 0px;
    bottom: -1px;
    position: absolute;
    border-bottom: 8px solid white;
    border-left: 16px solid transparent;
    left: -31px;
    z-index: 5555;
`