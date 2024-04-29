import { createSlice } from "@reduxjs/toolkit";

const campaignSlice = createSlice({
    name: "dropdown",
    initialState: {
        campaignDropdown: [],
        advertiserDropdown: [],
        managerDropdown: [],
    },
    reducers: {
        fetchCampaignDropdown: (state) => {},
        fetchCampaignDropdownSuccess: (state, action) => {
            const data = action.payload.data;
            state.campaignDropdown = data.items;
        },
        fetchAdvertiserDropdown: (state) => {},
        fetchAdvertiserDropdownSuccess: (state, action) => {
            const data = action.payload.data;
            state.advertiserDropdown = data.items;
        },
        fetchManagerDropdown: (state) => {},
        fetchManagerDropdownSuccess: (state, action) => {
            const data = action.payload.data;
            state.managerDropdown = data.items;
        },
    }
});

export const { 
    fetchCampaignDropdown,
    fetchCampaignDropdownSuccess,
    fetchAdvertiserDropdown,
    fetchAdvertiserDropdownSuccess,
    fetchManagerDropdown,
    fetchManagerDropdownSuccess,
} = campaignSlice.actions;

export default campaignSlice.reducer;