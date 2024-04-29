import { createSlice } from "@reduxjs/toolkit";

const campaignSlice = createSlice({
    name: "campaign",
    initialState: {
        campaigns: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        countryFilterValue: '',
        visibilityFilterValue: '',  
        error: '',
    },
    reducers: {
        fetchCampaigns: (state) => {
            state.loading = true;
        },
        fetchCampaignsSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.campaigns = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchCampaignsFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
        },
        setCountryFilterValue: (state, action) => {
            state.countryFilterValue = action.payload.country;
        },
        setVisibilityFilterValue: (state, action) => {
            state.visibilityFilterValue = action.payload.visibilty;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const { 
    fetchCampaigns,
    fetchCampaignsSuccess,
    fetchCampaignsFailed,
    setCountryFilterValue,
    setVisibilityFilterValue,
    refreshTable,
} = campaignSlice.actions;

export default campaignSlice.reducer;