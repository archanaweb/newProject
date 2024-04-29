import { createSlice } from "@reduxjs/toolkit";

const menuToggle = createSlice({
    name: "menuToggle",
    initialState:{ 
        togglePushMenu: true,
        toggleCampaignDropdownMenu: false,
        toggleReportDropdownMenu: false,
        toggleTransactionsDropdownMenu: false,
        toggleUserProfileDropdownMenu: false,
    },
    reducers: {
        togglePushMenu: state => {state.togglePushMenu = !state.togglePushMenu},
        toggleCampaignDropdownMenu: state => {state.toggleCampaignDropdownMenu = !state.toggleCampaignDropdownMenu},
        toggleReportDropdownMenu: state => {state.toggleReportDropdownMenu = !state.toggleReportDropdownMenu},
        toggleTransactionsDropdownMenu: state => {state.toggleTransactionsDropdownMenu = !state.toggleTransactionsDropdownMenu},
        toggleUserProfileDropdownMenu: state => {state.toggleUserProfileDropdownMenu = !state.toggleUserProfileDropdownMenu},
    }
});

export const {  
    togglePushMenu,
    toggleCampaignDropdownMenu,
    toggleReportDropdownMenu,
    toggleTransactionsDropdownMenu,
    toggleUserProfileDropdownMenu

} = menuToggle.actions;

export default menuToggle.reducer;