import styled from "styled-components";

export const ContentWrapper  = styled.div`
    min-height: calc(100vh - 101px);
    // background-color: #f3f3f3;
    background-color: #fff;
    padding-top: 36px;
    z-index: 800;
    
    &.sidebar-opened {
        -webkit-transition: -webkit-transform 0.3s ease-in-out, margin 0.3s ease-in-out;
        -moz-transition: -moz-transform 0.3s ease-in-out, margin 0.3s ease-in-out;
        -o-transition: -o-transform 0.3s ease-in-out, margin 0.3s ease-in-out;
        transition: transform 0.3s ease-in-out, margin 0.3s ease-in-out;
        margin-left: 200px;
        z-index: 820;
    } 
    
    &.sidebar-closed {
        margin-left: 70px !important;
        z-index: 840;
    }   

    @media (min-width: 768px) {
        .sidebar-mini.sidebar-collapse .content-wrapper,
        .sidebar-mini.sidebar-collapse .right-side,
        .sidebar-mini.sidebar-collapse .main-footer {
          margin-left: 70px !important;
          z-index: 840;
        }
        .sidebar-mini.sidebar-collapse .main-sidebar {
          -webkit-transform: translate(0, 0);
          -ms-transform: translate(0, 0);
          -o-transform: translate(0, 0);
          transform: translate(0, 0);
          width: 70px !important;
          z-index: 850;
        }
        .sidebar-mini.sidebar-collapse .sidebar-menu > li {
          position: relative;
        }
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > a {
          margin-right: 0;
          color: #1e3d73;
          text-align: center;
        }
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > a:hover {
          background: #2a3142;
          color: #fff;
        } 
      
        .sidebar-mini.sidebar-collapse .sidebar-menu>li:hover>a{
          background: #2a3142;
          border-radius: 4px;
        }
      
        .sidebar-mini.sidebar-collapse .sidebar-menu>li:hover>a i{
          color: #fff;
          background: #2a3142;
          border-top-right-radius: 0px;
          border-bottom-right-radius: 0px;
        }
      
        .sidebar-mini.sidebar-collapse .treeview-menu > li > a{
          color: #fff;
          padding: 8px 12px;
        }
      
         .sidebar-mini.sidebar-collapse .treeview-menu > li > a:hover,  
         .sidebar-mini.sidebar-collapse .treeview-menu > li > a:hover i{
          color: #fff;
        }
      
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > a > span {
          border-radius: 4px;
        }  
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > .treeview-menu {
          padding-top: 5px;
          padding-bottom: 5px;
          border-bottom-right-radius: 4px;
        }
      
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > a > span,
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > .treeview-menu,
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > a > .pull-right,
        .sidebar-mini.sidebar-collapse .sidebar-menu > li > a > span > .pull-right,
        .sidebar-mini.sidebar-collapse .sidebar-menu li.header {
          display: none !important;
          -webkit-transform: translateZ(0);
        }
      
    }
`

export const Content = styled.div`
    min-height: 100vh;
    padding: 10px 8px 10px;
    margin-right: auto;
    margin-left: auto;   
    padding-left: 0;
    padding-bottom: 0;
`