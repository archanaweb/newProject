import { createSlice } from "@reduxjs/toolkit";

const clickSlice = createSlice({
    name: "click",
    initialState: {
        clicks: [],
        selectedClickIds: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        statusFilterValue: '',
        campaignFilterValue: '',
        goalFilterValue: '',  
        publisherFilterValue: '',  
        advertiserFilterValue: '',  
        managerFilterValue: '',  
        error: '',
    },
    reducers: {
        fetchClicks: (state) => {
            state.loading = true;
        },
        fetchClicksSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.clicks = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchClicksFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
        },
        setStatusFilterValue: (state, action) => {
            state.statusFilterValue = action.payload.status;
        },
        setCampaignFilterValue: (state, action) => {
            state.campaignFilterValue = action.payload.campaign;
        },
        setGoalFilterValue: (state, action) => {
            state.goalFilterValue = action.payload.goal;
        },
        setPublisherFilterValue: (state, action) => {
            state.publisherFilterValue = action.payload.publisher;
        },
        setAdvertiserFilterValue: (state, action) => {
            state.advertiserFilterValue = action.payload.advertiser;
        },
        setManagerFilterValue: (state, action) => {
            state.managerFilterValue = action.payload.manager;
        },
        setSelectedClickIds: (state, action) => {
            state.selectedClickIds = action.payload.selectedClickIds;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const { 
    fetchClicks,
    fetchClicksSuccess,
    fetchClicksFailed,
    setStatusFilterValue,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setSelectedClickIds,
    refreshTable,
} = clickSlice.actions;

export default clickSlice.reducer;