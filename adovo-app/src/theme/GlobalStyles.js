import {createGlobalStyle} from "styled-components";

const GlobalStyles  = createGlobalStyle`
    html,
    body {
      height: 100%;
    }
    .layout-boxed html,
    .layout-boxed body {
      height: 100%;
    }
    body { 
      font-family: 'Open Sans';
      color: #6c757d;
      font-weight: 400;
    }
    .link-text {
      color: #0769f9e8 !important;
      font-weight: bold;
    }
    ::-webkit-scrollbar {
      width: 9px;
    }
    
    /* Track */
    ::-webkit-scrollbar-track {
      background: #fff; 
    }
     
    /* Handle */
    ::-webkit-scrollbar-thumb {
      background: #a2a2a2; 
    }
    
    /* Handle on hover */
    // ::-webkit-scrollbar-thumb:hover {
    //   background: #555; 
    // }
    .main-sidebar::-webkit-scrollbar-thumb {
      background: transparent;
    }
    .main-sidebar:hover::-webkit-scrollbar-thumb {
      background: #a2a2a2;
      transition: all .2s ease-out;
    }
    .balanceData {
      border-radius: 12px
    }
    .balanceData h3 {
      position: relative
    }
    .balanceData h3::before {
      content: '';
      position: absolute;
      background: #ffffffd4;
      width: 30px;
      height: 2px;
      bottom: -4px;
    }
    .balanceData ul{
      padding: 0;
      margin: 0;
    }
    .balanceData p, .balanceData li{
      font-size: 12px;
      color: #ffffffde;
    }
    .balanceData li{
      display:flex;
    }
    .statsUp h5 {
      background: #00800029;
      border-radius: 6px;
      padding: 4px;
    }
`

export default GlobalStyles;