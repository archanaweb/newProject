import { createSlice } from "@reduxjs/toolkit";

import {
    getJwtTokenFromLocalStorage,
    setJwtTokenToLocalStorage,
    setUserTypeToLocalStorage,
    removeUserTypeFromLocalStorage,
    removeJwtTokenFromLocalStorage} from '../../../services/localStorage';
import {fetchAdvertiserFailed} from "../advertiser/advertiserSlice"

const jwtToken = getJwtTokenFromLocalStorage();
const authenticated = jwtToken != null && jwtToken.length > 0;
const loginSlice = createSlice({
    name: "login",
    initialState: {
        authenticated: authenticated,
        pending: false,
        error: null    
    },
    reducers: {
        doLoginRequest: (state) => {
            state.pending = true;
            state.error = null;
        },
        loginSuccess: (state, action) => {
            state.pending = false;
            state.error = null;
            state.authenticated = true;
            setJwtTokenToLocalStorage(action.payload.token);
            setUserTypeToLocalStorage();
        },
        loginFailed: (state, action) => {
            state.pending = false;
            state.authenticated = false;
            state.error = action.payload.error;
            removeJwtTokenFromLocalStorage();
            removeUserTypeFromLocalStorage();
        },
        logout: (state) => {
            state.error = null;
            state.authenticated = false;
            removeJwtTokenFromLocalStorage();
            removeUserTypeFromLocalStorage();
        },
        setAuthenticated: (state, action) => {
            state.authenticated = action.authenticated;    
        }
    },
    extraReducers: {
        [fetchAdvertiserFailed]: (state, action) => {
            removeJwtTokenFromLocalStorage();
            removeUserTypeFromLocalStorage();
            state.authenticated = false
        }
      }
});

export const { 
    doLoginRequest,
    loginSuccess,
    loginFailed,
    logout,
    setAuthenticated
} = loginSlice.actions;

export default loginSlice.reducer;