import styled from "styled-components";

export const FormWrapper = styled.div`   

    h4{
        font-size: 16px;
        color: #222;
    }

    label.fancy{
        font-size: 13px;
        font-weight: 600;
    }

    .form-control{
        border-radius: 2px;
        font-size: 13px;
        min-height: 38px;
    }

    .help{
        font-size: 11px;
        color: #858796;
        font-weight: 500;
        font-style: italic;
    }

    .btn-info{
        border: none;
        padding: 4px 15px;
        border-radius: 2px;
    }

    
    .btn:focus {
        outline: 0;
        box-shadow: none;
    }

    .btn:hover {
        color: #0056b3;
        text-decoration: none;
    }

    .form-help{
        font-size: 11px;
        color: #858796;
        font-weight: 500;
    }
    
    .error {
        font-size: 12px;
        color: #e31515;
        font-weight: bold;
        margin: 5px 0 0;
    }

    .redstar {
        color: red;
    }

    .btn-blue{
        background: #1d76f9;
        color: #fff;
        padding: 4px 25px;
        font-size: 13px;
        border-radius: 2px;
        border: 1px solid #1d76f9;
    }
    
`