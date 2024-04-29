import { createSlice } from "@reduxjs/toolkit";

const publisherReportSlice = createSlice({
    name: "publisherReport",
    initialState: {
        publisherReports: [],
        selectedIds: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        campaignFilterValue: '',
        goalFilterValue: '',  
        publisherFilterValue: '',  
        advertiserFilterValue: '',  
        managerFilterValue: '',  
        currencyFilterValue: '',  
        error: '',
    },
    reducers: {
        fetchPublisherReport: (state) => {
            state.loading = true;
        },
        fetchPublisherReportSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.publisherReports = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchPublisherReportFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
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
        setCurrencyFilterValue: (state, action) => {
            state.currencyFilterValue = action.payload.currency;
        },
        setSelectedIds: (state, action) => {
            state.selectedIds = action.payload.setSelectedIds;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const { 
    fetchPublisherReport,
    fetchPublisherReportSuccess,
    fetchPublisherReportFailed,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setCurrencyFilterValue,
    setSelectedIds,
    refreshTable,
} = publisherReportSlice.actions;

export default publisherReportSlice.reducer;