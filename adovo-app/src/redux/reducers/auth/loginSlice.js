import { createSlice } from "@reduxjs/toolkit";

import {
    getJwtTokenFromLocalStorage,
    setJwtTokenToLocalStorage,
    removeJwtTokenFromLocalStorage,
    setUserTypeToLocalStorage,
    removeUserTypeFromLocalStorage
} from '../../../services/localStorage';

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
            setJwtTokenToLocalStorage(action.payload.token);
            setUserTypeToLocalStorage(action.payload.userType);
            state.authenticated = true;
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
        }
    }
});

export const { doLoginRequest, loginSuccess, loginFailed, logout} = loginSlice.actions;

export default loginSlice.reducer;