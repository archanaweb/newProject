import { createSlice } from "@reduxjs/toolkit";

const publisherSlice = createSlice({
    name: "publisher",
    initialState: {
        detail: {},
        error: '',
    },
    reducers: {
        fetchPublisher: (state) => {
            state.loading = true;
        },
        fetchPublisherSuccess: (state, action) => {
            state.detail = action.payload.data;
        },
        fetchPublisherFailed: (state, action) => {
            state.error = action.payload.error;
        }
    }
});

export const { 
    fetchPublisher,
    fetchPublisherSuccess,
    fetchPublisherFailed,
} = publisherSlice.actions;

export default publisherSlice.reducer;
