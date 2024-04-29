import styled from "styled-components";

export const MainHeader = styled.header`
    position: relative;
    max-height: 100px;
    z-index: 1030;
`

export const TopNav = styled.nav`
    padding: 0 20px;
    border-bottom: 1px solid #67708b42;
    z-index: 111;
    
    .nav-link {
        position: relative;
    }
    
    .navbar-light .navbar-nav .nav-link{
      color: #495057;
      padding: 4px 10px;
      text-transform: uppercase;
    }
    
    navbar-light .navbar-nav .sidebar-toggle .la-bars{  
      font-size: 24px;
      line-height: 24px;
      top: 1px;
      position: relative;
      color: #222;
    }
    
    .navbar-nav .nav-item {
      margin: 0;
    }
    
    .navbar-nav .nav-item svg{
      height: 20px;
      width: 125px;
    }
    
    .navbar-nav .nav-item.navRequest{
      line-height: 10px;
      font-size: 12px;
      position: relative;
    }
    
    .navbar-nav .nav-item.navRequest2 a{   
      position: relative;
      top: 0px;
    }
    
     
    .navbar-nav .nav-item.navRequest a .count{
        background: #e91e63;
        color: #fff;
        padding: 1px 5px;
        border-radius: 30px;
        margin-left: 1px;
    }
    
    .navbar-nav .nav-item .supCount{
      background: #f5a623;
      color: #fff;
      padding: 0 3px;
      border-radius: 10px;
    }

    .navbar-nav .navIcon {
      background: #0769f9e8;
      color: #fff;
      margin-right: 10px;
      border-radius: 4px;
    }

    .navbar-nav .navIcon .nav-link {
      color: #fff;
      padding: 5px 10px;
      position: relative;
      top: -1px;
    }

    .navbar-nav .nav-link {
      color: #495057;
      padding: 4px 10px;
      text-transform: uppercase;
      font-weight: 500;
    }

    .sidebar-toggle{
      background: transparent;
      border: none;
    }

    .sidebar-toggle:focus{
      outline: none;
    }

    .sidebar-toggle .la-bars{
      color: #222;
      font-size: 24px;
      padding: 8px 0 0;
    }
    
    .usernav{
      padding: 0;
      margin: 0;
      list-style: none;
    }
    
    .usernav li{
      float: left;
      list-style-type: none;
      position: relative;
    }

    .usernav li .dropdown-menu{
      border-radius: 2px;
      right: -20px;
      min-width: 138px;
    }

    .usernav li .dropdown-menu .dropdown-item{
      font-size: 13px;
      padding: 4px 6px;
    }
    
    .usernav li button{
      padding: 5px 0 5px;
      background: #fff;
      border: none;
    }
    
    .usernav li button:focus{
      outline:none;
    }

    .usernav .header-profile-user {
        height: 44px;
        width: 44px;
        background-color: #f6f6f6;
        padding: 0 0;
        margin-right: 10px;
    }
    
    .usernav li button .caption{
    
    }
    
    .usernav li button .caption h6{
      font-size: 14px;
      color: #3f414d;
      font-weight: 600;
      white-space: nowrap;
    }
    
    .usernav li button .caption p{
        line-height: 14px;
        font-size: 13px;
        color: #9d9b9b;
    }
    
    .navbar-nav[class*="-right"] .dropdown-menu {
      left: auto;
      margin-top: -3px;
      right: 0;
    }
    
    @media (max-width: 575.98px) {
      .navbar-nav[class*="-right"] .dropdown-menu {
        left: 0;
        right: auto;
      }
    }
    
    .dropdown-legacy .dropdown-menu {
      top: 3rem;
      margin-top: 0;
    }
    
    .navbar-light .navbar-nav .navIcon{
      background: #1e3d73;
      color: #fff;
      margin-right: 10px;
      border-radius: 4px;
    }
    
    .navbar-light .navbar-nav .navIcon .nav-link{
        color: #fff;
        padding: 5px 10px;
        position: relative;
        top: -1px;
    }
    
    .navIcon i{
        vertical-align: middle;
        line-height: 12px;
    }
    
    .navIcon .count{
      position: absolute;
      left: 74%;
      width: 10px;
      height: 10px;
      border-radius: 100%;
      background: #f5a623;
      top: -6px;
      border: 2px solid #fff;
    }
    
    .Navtrial a{
        border: 1px solid #fff;
        border-radius: 100px;
        background: #e91e63;
        color: #fff !important;
        padding: 4px 0;
        position: relative;
        top: 8px;
    }
`