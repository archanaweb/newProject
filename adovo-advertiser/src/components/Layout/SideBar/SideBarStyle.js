import styled from "styled-components";

export const MainSidebar = styled.aside`
    

    &.main-sidebar{
      position: fixed;
      top: 0;
      left: 0;
      padding-top: 60px;
      height: calc(100vh - 20px);
      overflow-y: auto;
      width: 200px;
      z-index: 810;
      -webkit-transition: -webkit-transform 0.3s ease-in-out, width 0.3s ease-in-out;
      -moz-transition: -moz-transform 0.3s ease-in-out, width 0.3s ease-in-out;
      -o-transition: -o-transform 0.3s ease-in-out, width 0.3s ease-in-out;
      transition: transform 0.3s ease-in-out, width 0.3s ease-in-out;
      background: #263238;
      border-right: 1px solid #67708b42;
    }

    &.sidebar-collapse{
      .sidebar-menu{
        
        li{
          
          a {            
            
            i{
              color: rgba(255,255,255,.5);
            }
          }
        } 
      } 
    }

    .sidebar {
      padding: 0 4px;
    }
    
    .sidebar-menu {
      list-style: none;
      margin: 0;
      padding: 0;

      li {
        position: relative;
        margin: 0;
        padding: 0;

        &.active{
          span {
            color: #fff;
          }

          a{
              i{
                color: #fff;
              }
          }

        }

        &.menu-open{
          background: #e7ecee;
          border-radius: 5px;

          .treeview-menu{

            li {

                a{
                  color: #263238;
                }
            }
          }

          a{
            color: #263238;
          }
        }

        a{
          margin-bottom: 0.2rem;
          padding: 0 0;
          font-size: 15px;
          font-weight: 500;
          color: rgba(255,255,255,.5);
          position: relative;
          display: block;

          i{
            
            &.menuIcon{
              margin-right: 2px;
              font-style: normal;
              height: 40px;
              width: 40px;
              line-height: 40px;
              text-align: center;
              border-radius: 4px;
              font-size: 16px;
            }

          }

          span {
            margin-left: 8px;
          }

        }

      } 

    } 


      
   
    .sidebar-menu > li .label,
    .sidebar-menu > li .badge {
      margin-right: 5px;
    }
    .sidebar-menu > li .badge {
      margin-top: 3px;
    }
    .sidebar-menu li.header {
      padding: 10px 25px 10px 15px;
      font-size: 12px;
    }
    .sidebar-menu li > a > .fa-angle-left,
    .sidebar-menu li > a > .pull-right-container > .fa-angle-left {
      width: auto;
      height: auto;
      padding: 0;
      margin-right: 10px;
      -webkit-transition: transform 0.5s ease;
      -o-transition: transform 0.5s ease;
      transition: transform 0.5s ease;
    }
    .sidebar-menu li > a > .fa-angle-left {
      position: absolute;
      top: 50%;
      right: 10px;
      margin-top: -8px;
    }
    .sidebar-menu .menu-open > a > .fa-angle-left,
    .sidebar-menu .menu-open > a > .pull-right-container > .fa-angle-left {
      -webkit-transform: rotate(-90deg);
      -ms-transform: rotate(90deg);
      -o-transform: rotate(90deg);
      transform: rotate(90deg);
    }
    .sidebar-menu .active > .treeview-menu {
      display: block;
    }
    
    .sidebar-expanded-on-hover .main-footer,
    .sidebar-expanded-on-hover .content-wrapper {
      margin-left: 50px;
    }
    .sidebar-expanded-on-hover .main-sidebar {
      box-shadow: 3px 0 8px rgba(0, 0, 0, 0.125);
    }
    .sidebar-menu,
    .sidebar-menu > li.header {
      white-space: nowrap;
      overflow: hidden;
    }
    .sidebar-menu:hover {
      overflow: visible;
    }
    .sidebar-menu > li.header {
      overflow: hidden;
      text-overflow: clip;
    }
    .sidebar-menu li > a {
      position: relative;
    }
    .sidebar-menu li > a > .pull-right-container {
      position: absolute;
      right: 10px;
      top: 50%;
      margin-top: -7px;
    }

    .treeview-menu {
      display: none;
      list-style: none;
      padding: 0;
      margin: 0;
      padding-left: 5px;
    }
    .treeview-menu .treeview-menu {
      padding-left: 20px;
    }
    .treeview-menu > li {
      margin: 0;
    }
    .treeview-menu > li > a {
      padding: 8px 45px;
      display: block;
      font-size: 14px;
      color: #777d74;
    }
    
    .treeview-menu > li > a:hover,  .treeview-menu > li > a:hover i{ 
      color: #1e3d73;
    } 
    .treeview-menu > li > a > i{  
      margin-right: 18px;
    }
    .treeview-menu > li > a > .pull-right-container > .fa-angle-left,
    .treeview-menu > li > a > .pull-right-container > .fa-angle-down,
    .treeview-menu > li > a > .fa-angle-left,
    .treeview-menu > li > a > .fa-angle-down {
      width: auto;
    }
    .treeview > ul.treeview-menu {
      overflow: hidden;
      height: auto;
      padding-top: 0px !important;
      padding-bottom: 0px !important;
    }
    .treeview.menu-open > ul.treeview-menu {
      overflow: visible;
      height: auto;
      display: block;
    }

    .dropdown-divider{
      border-top: 1px solid #3e3e3e;
    }

    .sidebar-heading{
      font-size: 12px;
      font-weight: 600;
      color: #a7a6a6;
      margin: 18px 0 8px;
    }

    .manager-card{
      text-align: center;
      position: relative;
      display: block;
      background: #5f605e;
      padding: 15px 10px;
      border-radius: 4px;
      word-break: break-word;
      // position: absolute;
      // bottom: 0;
      // width: 96%;
      box-shadow: 0 2px 6px 0 rgb(0 0 0 / 3%), 0 1px 4px 0 rgb(0 0 0 / 4%), 0 0 3px 0 rgb(0 0 0 / 5%);

      p{
        margin: 0 0 2px;

        a{
          font-size: 12px;
          color: #ffffff;

          img{
            width: 50px;
          }
        }
      }

    }

    @media (min-width: 768px) {     
      &.sidebar-collapse{
        -webkit-transform: translate(0, 0);
        -ms-transform: translate(0, 0);
        -o-transform: translate(0, 0);
        transform: translate(0, 0);
        width: 70px !important;
        z-index: 850;
      }
      &.sidebar-collapse .sidebar-menu > li {
        position: relative;
      }
      &.sidebar-collapse .sidebar-menu > li > a {
        margin-right: 0;
        color: #1e3d73;
        text-align: center;
      }
      &.sidebar-collapse .sidebar-menu > li > a:hover {
        background: #2a3142;
        color: #fff;
      } 
    
      &.sidebar-collapse .sidebar-menu>li:hover>a{
        background: #2a3142;
        border-radius: 4px;
      }
    
      &.sidebar-collapse .sidebar-menu>li:hover>a i{
        color: #fff;
        background: #2a3142;
        border-top-right-radius: 0px;
        border-bottom-right-radius: 0px;
      }
    
      &.sidebar-collapse .treeview-menu > li > a{
        color: #fff;
        padding: 8px 12px;
      }
    
      &.sidebar-collapse .treeview-menu > li > a:hover,  
      &.sidebar-collapse .treeview-menu > li > a:hover i{
        color: #fff;
      }
    
      &.sidebar-collapse .sidebar-menu > li > a > span {
        border-radius: 4px;
      }  
      &.sidebar-collapse .sidebar-menu > li > .treeview-menu {
        padding-top: 5px;
        padding-bottom: 5px;
        border-bottom-right-radius: 4px;
      }
    
      &.sidebar-collapse .sidebar-menu > li > a > span,
      &.sidebar-collapse .sidebar-menu > li > .treeview-menu,
      &.sidebar-collapse .sidebar-menu > li > a > .pull-right,
      &.sidebar-collapse .sidebar-menu > li > a > span > .pull-right,
      &.sidebar-collapse .sidebar-menu li.header {
        display: none !important;
        -webkit-transform: translateZ(0);
      }

      &.sidebar-collapse .sidebar-menu > li:hover > a > span:not(.pull-right),
      &.sidebar-collapse .sidebar-menu > li:hover > .treeview-menu {
        display: block !important;
        position: absolute;
        width: 180px;
        left: 62px;
        margin: 0 0px;
        background: #2a3142;
        color: #fff;
      }

      &.sidebar-collapse .sidebar-menu > li:hover > a > span:not(.pull-right){
        text-align: left;
        padding: 9px 14px;
        height: 40px;
        text-align: left;
        padding: 9px 14px;
        height: 40px;
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
      }

      &.sidebar-collapse .sidebar-menu > li:hover > a > span.pull-right-container{
        display: none ! important;
      }
      &.sidebar-collapse .sidebar-menu > li:hover > a > span {
        top: 0;
        margin-left: -3px;
        padding: 8px 0 9px;
        background-color: inherit;
      }
      &.sidebar-collapse .sidebar-menu > li:hover > a > .pull-right-container {
        position: relative !important;
        float: right;
        width: auto !important;
        left: 180px !important;
        top: -22px !important;
        z-index: 900;
      }
      &.sidebar-collapse .sidebar-menu > li:hover > a > .pull-right-container > .label:not(:first-of-type) {
        display: none;
      }
      &.sidebar-collapse .sidebar-menu > li:hover > .treeview-menu {
        top: 38px;
        margin-left: 0;
      }
     
    }

`

