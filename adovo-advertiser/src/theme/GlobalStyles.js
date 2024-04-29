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
      font-family: 'Manrope', sans-serif;
      color: #6c757d;
      font-weight: 400;
    }
    .link-text {
      color: #0769f9e8 !important;
      font-weight: bold;
    }
`

export default GlobalStyles;