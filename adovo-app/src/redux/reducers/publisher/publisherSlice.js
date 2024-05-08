import { createSlice } from "@reduxjs/toolkit";

const publisherSlice = createSlice({
    name: "publisher",
    initialState: {
        publishers: [],
        selectedPublisherIds: [],
        dropdownPublishers: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        statusFilterValue: [],
        countryFilterValue: '',
        managerFilterValue: [],  
        error: '',
    },
    reducers: {
        fetchPublisher: (state) => {
            state.loading = true;
        },
        fetchDropdowndPublishers: (state) => {
        },
        fetchPublisherSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.publishers = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchPublisherFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
        },
        fetchDropdownPublishersSuccess: (state, action) => {
            state.dropdownPublishers = action.payload.dropdownPublishers;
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
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        },
        setSelectedPublisherIds: (state, action) => {
            state.selectedPublisherIds = action.payload.selectedPublisherIds;
        }
    }
});

export const { 
    fetchPublisher,
    fetchPublisherSuccess,
    fetchPublisherFailed,
    setStatusFilterValue,
    setCountryFilterValue,
    setManagerFilterValue,
    setSelectedPublisherIds,
    refreshTable,
    fetchDropdowndPublishers,
    fetchDropdownPublishersSuccess,
} = publisherSlice.actions;

export default publisherSlice.reducer;