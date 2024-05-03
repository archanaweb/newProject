import React from 'react';
import { Audio } from 'react-loader-spinner'
// import "react-loader-spinner/dist/loader/css/react-spinner-loader.css";
import styled from 'styled-components';
import { useSelector } from 'react-redux';
import { tr } from 'date-fns/locale';

const LoadingWrapper = styled.div`
    position: fixed;
    top: 50%;
    left: 50%;
    z-index: 111;

    &:before{
        content: '';
        display: block;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(rgb(103 112 139 / 6%),rgb(103 112 139 / 11%));
        background: -webkit-radial-gradient(rgb(103 112 139 / 6%),rgb(103 112 139 / 11%));
    }

    svg{
        position: relative;
    }


`

const TrakleadLoader = () => {
    const show = useSelector(state => state.loader.show);
    if(!show) return null;
    return (
        <LoadingWrapper>
            <Audio
                height="80"
                width="80"
                radius="9"
                color="green"
                ariaLabel="loading"
                wrapperStyle
                wrapperClass
                />
        </LoadingWrapper>
    )
}

export default TrakleadLoader;
