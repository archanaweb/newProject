import { createSlice } from "@reduxjs/toolkit";

const monthlyReportSlice = createSlice({
    name: "monthlyReport",
    initialState: {
        monthlyReports: [],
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
        fetchMonthlyReport: (state) => {
            state.loading = true;
        },
        fetchMonthlyReportSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.monthlyReports = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchMonthlyReportFailed: (state, action) => {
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
    fetchMonthlyReport,
    fetchMonthlyReportSuccess,
    fetchMonthlyReportFailed,
    setCampaignFilterValue,
    setGoalFilterValue,
    setPublisherFilterValue,
    setAdvertiserFilterValue,
    setManagerFilterValue,
    setCurrencyFilterValue,
    setSelectedIds,
    refreshTable,
} = monthlyReportSlice.actions;

export default monthlyReportSlice.reducer;