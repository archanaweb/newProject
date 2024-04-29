import { createSlice } from "@reduxjs/toolkit";

const conversionsSlice = createSlice({
    name: "conversions",
    initialState: {
        conversions: [],
        selectedConversionIds: [],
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
        fetchConversions: (state) => {
            state.loading = true;
        },
        fetchConversionsSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.conversions = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchConversionsFailed: (state, action) => {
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
        setSelectedConversionIds: (state, action) => {
            state.selectedConversionIds = action.payload.selectedConversionIds;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const { 
    fetchConversions,
    fetchConversionsSuccess,
    fetchConversionsFailed,
    setStatusFilterValue,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setSelectedConversionIds,
    refreshTable,
} = conversionsSlice.actions;

export default conversionsSlice.reducer;