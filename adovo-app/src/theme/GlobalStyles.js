import { createGlobalStyle } from 'styled-components';
import { lightTheme } from './Theme';

const GlobalStyles = createGlobalStyle`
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
    button, input, optgroup, select, textarea{
      font-family: 'Open Sans';
    }
    .link-text {
      color: #606060e8 !important;
      font-weight: bold;
      font-size:12px;
      &&:hover{
        color: #0769f9e8 !important;
      }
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
      background: #babac0; 
      border-radius: 16px;
      // border: 4px solid #fff;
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
    .backdrop {
      background-color: #000000a3;
        z-index: 9999;
        position: fixed;
        top: 0;
        left: 0;
        height: 100vh;
        width: 100%;
        opacity: 0;
        pointer-events: none;
    }
    .opened_modal .backdrop {
      opacity: 1;
        pointer-events: all;
    }
    .addModal{
      position: fixed;
      width:50%;
      height: 100%;
      top: 0;
      right: 0;
      z-index: 99999;
      background: #fff;
      box-shadow: 0 2px 2px #444;
      transform: translate(100%);
      transition: all .4s;
      padding: 10px;
      overflow-y: auto;
      padding-left: 30px;
  }
  .addModal.openModal{
      transform: translate(0);
  }
  .closeButton{
    cursor: pointer;
    border: 1px solid #ddd;
    border-radius: 6px;
    padding: 2px 8px;
    transition: all .3s;
  }
  
  .closeButton:hover{
    background: #ddd;
  }
  .addForm label {
    font-size: 13px;
    font-weight: bold;
    margin-bottom: 6px;
    color: #343434;
  }
  .addForm .form-control {
    border-radius: 6px;
    border: 1.3px solid #a5a7a9;
    font-size: 13px;
    
  }
  .form-group{
    width: 100%
  
  }
  .form-control::placeholder {
    font-size: 12px;
    color: #b9b9b9;
}
  select:invalid {
    color: red;
  }
  input[type=checkbox] + label {
    cursor: pointer;
    padding: 0.2em;
    margin: 0
}

input[type=checkbox] + label {
  cursor: pointer;
  padding: 0.2em;
  margin: 0
}
.redstar {
  color: red;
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
  background: #fff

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
}
.primary_bg {
  background: ${props => props.theme.colors.primary}
}
.primary_text {
  color: ${props => props.theme.colors.primary}
}
.add_btn:hover {
  background: ${props => props.theme.colors.primary};
  color: #fff
  
}
.table-responsive {
  border-left: 1px solid #ddd;
}
.error {
  position: absolute;
  color: red;
  font-size: 11px;
  bottom: -18px;
  left: 5px;
}
.form-group {
  position: relative;
}
.opened_modal{
  overflow: hidden;
}
.tp_dropdownWrapper{
  transform: translateY(-37px) !important;
}

`

export default GlobalStyles;
