import styled from "styled-components";

export const StatBox = styled.div`
   
.statBox {

    .card{

        box-shadow: 0 2px 4px rgb(15 34 58 / 12%);
        margin-bottom: 15px;
        border: none;

        .card-body{

            .mini-stat{

                .mini-stat-icon {
                    width: 60px;
                    height: 60px;
                    display: inline-block;
                    line-height: 60px;
                    text-align: center;
                    font-size: 30px;
                    border-radius: 50%;
                    color: #fff;
                }

                .bg-purple {
                    background-color: #6d60b0!important;
                }

                .mini-stat-info {
                    font-size: 14px;
                    padding-top: 2px;
                    
                    span {
                        display: block;
                        font-size: 22px;
                        font-weight: 400;
                    }

                }

                .text-purple {
                    color: #6d60b0!important;
                }

                .float-end {
                    float: right!important;
                }

                .font-13 {
                    font-size: 13px;
                }
            }
        }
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

