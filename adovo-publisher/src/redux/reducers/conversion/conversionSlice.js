import { createSlice } from "@reduxjs/toolkit";

const conversionSlice = createSlice({
    name: "conversion",
    initialState: {
        conversions: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        conversionIdSearchValue: '',
        statusFilterValue: '',
        campaignFilterValue: '',
        goalFilterValue: '',
        error: '',
    },
    reducers: {
        fetchConversion: (state) => {
            state.loading = true;
        },
        fetchConversionSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.conversions = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchConversionFailed: (state, action) => {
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
        setConversionIdSearchValue:(state, action) => {
            state.conversionIdSearchValue = action.payload.clickId;
        }, 
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const { 
    fetchConversion,
    fetchConversionFailed,
    fetchConversionSuccess,
    setStatusFilterValue,
    setCampaignFilterValue,
    setGoalFilterValue,
    refreshTable,
    setConversionIdSearchValue
} = conversionSlice.actions;

export default conversionSlice.reducer;