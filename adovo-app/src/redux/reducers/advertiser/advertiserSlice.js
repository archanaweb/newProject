import { createSlice } from "@reduxjs/toolkit";

const advertiserSlice = createSlice({
    name: "advertiser",
    initialState: {
        advertisers: [],
        selectedAdvertiserIds: [],
        dropdownAdvertisers: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        statusFilterValue: '',
        countryFilterValue: '',
        managerFilterValue: '',  
        error: '',
    },
    reducers: {
        fetchAdvertiser: (state) => {
            state.loading = true;
        },
        fetchDropdowndvertiser: (state) => {
        },
        fetchAdvertiserSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.advertisers = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchAdvertiserFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
        },
        fetchDropdownAdvertiserSuccess: (state, action) => {
            state.dropdownAdvertisers = action.payload.dropdownAdvertisers;
        },
        setStatusFilterValue: (state, action) => {
            state.statusFilterValue = action.payload.status;
        },
        setCountryFilterValue: (state, action) => {
            state.countryFilterValue = action.payload.country;
        },
        setManagerFilterValue: (state, action) => {
            state.managerFilterValue = action.payload.manager;
        },
        setSelectedAdvertiserIds: (state, action) => {
            state.selectedAdvertiserIds = action.payload.selectedAdvertiserIds;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        }
    }
});

export const { 
    fetchAdvertiser,
    fetchAdvertiserSuccess,
    fetchAdvertiserFailed,
    setStatusFilterValue,
    setCountryFilterValue,
    setManagerFilterValue,
    setSelectedAdvertiserIds,
    refreshTable,
    fetchDropdowndvertiser,
    fetchDropdownAdvertiserSuccess,
} = advertiserSlice.actions;

export default advertiserSlice.reducer;