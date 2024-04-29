import { createSlice } from "@reduxjs/toolkit";

const advertiserSentLogSlice = createSlice({
    name: "advertiserSentLog",
    initialState: {
        advertiserSentLogs: [],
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
        fetchAdvertiserSentLogs: (state) => {
            state.loading = true;
        },
        fetchAdvertiserSentLogsSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.advertiserSentLogs = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchAdvertiserSentLogsFailed: (state, action) => {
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
    fetchAdvertiserSentLogs,
    fetchAdvertiserSentLogsSuccess,
    fetchAdvertiserSentLogsFailed,
    setCampaignFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    refreshTable,
} = advertiserSentLogSlice.actions;

export default advertiserSentLogSlice.reducer;