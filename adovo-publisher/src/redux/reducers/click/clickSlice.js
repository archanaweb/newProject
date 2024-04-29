import { createSlice } from "@reduxjs/toolkit";

const clickSlice = createSlice({
    name: "click",
    initialState: {
        clicks: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        clickIdSearchValue: '',
        statusFilterValue: '',
        campaignFilterValue: '',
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
        setClickIdSearchValue:(state, action) => {
            state.clickIdSearchValue = action.payload.clickId;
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
    refreshTable,
    setClickIdSearchValue
} = clickSlice.actions;

export default clickSlice.reducer;