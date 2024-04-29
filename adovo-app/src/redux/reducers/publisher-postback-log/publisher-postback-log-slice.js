import { createSlice } from "@reduxjs/toolkit";

const publisherPostbackLogSlice = createSlice({
    name: "publisherPostbackLog",
    initialState: {
        publisherPostbackLogs: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        campaignFilterValue: '', 
        publisherFilterValue: '',  
        advertiserFilterValue: '',  
        error: '',
    },
    reducers: {
        fetchPublisherPostbackLogs: (state) => {
            state.loading = true;
        },
        fetchPublisherPostbackLogsSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.publisherPostbackLogs = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchPublisherPostbackLogsFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
        },
        setCampaignFilterValue: (state, action) => {
            state.campaignFilterValue = action.payload.campaign;
        },
        setPublisherFilterValue: (state, action) => {
            state.publisherFilterValue = action.payload.publisher;
        },
        setAdvertiserFilterValue: (state, action) => {
            state.advertiserFilterValue = action.payload.advertiser;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const { 
    fetchPublisherPostbackLogs,
    fetchPublisherPostbackLogsSuccess,
    fetchPublisherPostbackLogsFailed,
    setCampaignFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    refreshTable,
} = publisherPostbackLogSlice.actions;

export default publisherPostbackLogSlice.reducer;