import { createSlice } from "@reduxjs/toolkit";

const modalSlice = createSlice({
    name: "modal",
    initialState:{ 
        showModal: false
    },
    reducers: {
        showModal: state => {state.showModal = true},
        closeModal: state => {state.showModal = false},
    }
});

export const {  
    showModal,
    closeModal,
} = modalSlice.actions;

export default modalSlice.reducer;