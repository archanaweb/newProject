import styled from "styled-components";

export const StatBox = styled.div`

.statsCard{

    .card{
        margin-bottom: 14px;
        -webkit-transition: all .4s;
        transition: all .4s;
        border: 1px solid #fff;
        -webkit-box-shadow: 0 2px 4px rgb(15 34 58 / 12%);
        box-shadow: 0 2px 4px rgb(15 34 58 / 12%);

        .card-body{
            padding: 1rem 1rem;

            .title {
                font-size: 13px;
                font-weight: 600;
            }

            .statsUp{
                
                h5 {
                    font-size: 13px;
                    font-weight: 700;
                }
            }

            .currencyFilter {
                border: 1px solid #ddd;
                color: #f1f1f1;
                background: #67708b;
                border-radius: 3px;
                font-size: 11px;
            }

            .cardFooter{

                h4 {
                    font-size: 20px;
                    color: #222;
                }

                a {
                    font-size: 12px;
                    text-decoration: underline;
                    color: #1e3d73;
                    font-weight: 700;
                }
            }

            .avatar-sm {
                height: 3rem;
                width: 3rem;
            }

            .avatar-title {
                -webkit-box-align: center;
                -ms-flex-align: center;
                align-items: center;
                background-color: #405189;
                color: #fff;
                display: -webkit-box;
                display: -ms-flexbox;
                display: flex;
                font-weight: 500;
                height: 100%;
                -webkit-box-pack: center;
                -ms-flex-pack: center;
                justify-content: center;
                width: 100%;

                i {
                    font-size: 20px;
                }

            }

            .bg-soft-info {
                color: #50a5f1;
                background-color: rgba(80,165,241,.25);
            }

            .bg-soft-success {
                color: #34c38f;
                background-color: rgba(52,195,143,.25);
            }

            .bg-soft-warning {
                color: #f1b44c;
                background-color: rgba(241,180,76,.25);
            }

            .bg-soft-primary {
                background-color: rgba(64,81,137,.18)!important;
            }

        }

    }
    


}
   
.small-box {
    padding: 0;
    margin-bottom: 12px;
    background-color: #fff;
    background-clip: border-box;
    border-radius: 0.25rem;

    .statTitle{        
        color: #fff;
        border: none;
        border-radius: 2px;
        padding: 2px 7px;
        position: relative;
        top: -10px;
        left: 11px;
        font-size: 12px;
        text-transform: uppercase;
        font-weight: 500;        
        
        i{
            font-size: 16px;
            margin-right: 3px;
            position: relative;
            top: 1px;
        }
    }

    .inner{
        padding: 10px 0 20px;
        box-shadow: 0 2px 4px rgb(15 34 58 / 12%);

        .heading{
            display: block;
            color: #b5b5b5;
            font-weight: 600;
            margin-bottom: 6px;
            font-size: 13px;
            font-style: italic;
        }

        .statCount{
            font-size: 14px;
        }
        
    } 

    .bgGreen{
        background: #62cb31;
    }

    .bgBlue{
        background: #007bff;
    }

    .bgPurple{
        background: #8a56b1;
    }

    .bgOrange{
        background: #ef663d;
    }

    .filterSelect{
        border: 1px solid #e7e7e7;
        color: #565656;
        font-size: 12px;
        position: relative;
        float: right;
        margin: 4px 8px 0px;
        cursor: pointer;
        font-weight: 500;

        &:focus-visible{
            outline: none;
        }

    }

} 
   
  

`

