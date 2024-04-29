import { createSlice } from "@reduxjs/toolkit";

const advertiserSlice = createSlice({
    name: "advertiser",
    initialState: {
        detail: {},
        error: '',
    },
    reducers: {
        fetchAdvertiser: (state) => {
            state.loading = true;
        },
        fetchAdvertiserSuccess: (state, action) => {
            state.detail = action.payload.data;
        },
        fetchAdvertiserFailed: (state, action) => {
            state.error = action.payload.error;
        }
    }
});

export const { 
    fetchAdvertiser,
    fetchAdvertiserSuccess,
    fetchAdvertiserFailed,
} = advertiserSlice.actions;

export default advertiserSlice.reducer;
