import { createSlice } from "@reduxjs/toolkit";

const campaignSlice = createSlice({
    name: "campaign",
    initialState: {
        campaigns: [],
        dropdownCampaigns: [],
        selectedCampaignIds: [],
        categories: [],
        verticals: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        statusFilterValue: '',
        countryFilterValue: '',
        advertiserFilterValue: '',  
        visibilityFilterValue: '',  
        error: '',
    },
    reducers: {
        fetchCampaigns: (state) => {
            state.loading = true;
        },
        fetchDropdownCampaigns: (state) => {
        },
        fetchCategories: (state) => {
        },
        fetchVerticals: (state) => {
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
        fetchDropdownCampaignsSuccess: (state, action) => {
            state.dropdownCampaigns = action.payload.dropdownCampaigns;
        },
        fetchCategoriesSuccess: (state, action) => {
            state.categories = action.payload.categories;
        },
        fetchVerticalsSuccess: (state, action) => {
            state.verticals = action.payload.verticals;
        },
        setStatusFilterValue: (state, action) => {
            state.statusFilterValue = action.payload.status;
        },
        setCountryFilterValue: (state, action) => {
            state.countryFilterValue = action.payload.country;
        },
        setAdvertiserFilterValue: (state, action) => {
            state.advertiserFilterValue = action.payload.advertiser;
        },
        setVisibilityFilterValue: (state, action) => {
            state.visibilityFilterValue = action.payload.visibilty;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        },
        setSelectedCampaignIds: (state, action) => {
            state.selectedCampaignIds = action.payload.selectedCampaignIds;
        }
    }
});

export const { 
    fetchCampaigns,
    fetchCampaignsSuccess,
    fetchCampaignsFailed,
    setStatusFilterValue,
    setCountryFilterValue,
    setManagerFilterValue,
    setAdvertiserFilterValue,
    setVisibilityFilterValue,
    setSelectedCampaignIds,
    refreshTable,
    fetchDropdownCampaigns,
    fetchDropdownCampaignsSuccess,
    fetchCategories,
    fetchCategoriesSuccess,
    fetchVerticals,
    fetchVerticalsSuccess,
} = campaignSlice.actions;

export default campaignSlice.reducer;