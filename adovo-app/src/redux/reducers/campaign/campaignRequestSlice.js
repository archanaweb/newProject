import { createSlice } from "@reduxjs/toolkit";

const campaignRequestSlice = createSlice({
    name: "campaignRequest",
    initialState: {
        campaignRequests: [],
        loading: false,
        refreshTable: false,
        totalCount: 0,
        pageCount: 0,
        statusFilterValue: '',
        publisherFilterValue: '',
        error: '',
        approveOrDclineCamapign: {
            showDialog: false,
            id: '',
            title: '',
            action: '',
            publisherId: ''
        },
    },
    reducers: {
        fetchCampaignRequests: (state) => {
            state.loading = true;
        },
        fetchCampaignRequestsSuccess: (state, action) => {
            state.loading = false;
            const data = action.payload.data;
            state.campaignRequests = data.items;
            state.totalCount = data.count;
            state.pageCount = Math.ceil(data.count/data.limit);
        },
        fetchCampaignRequestsFailed: (state, action) => {
            state.loading = false;
            state.error = action.payload.error;
        },
        setStatusFilterValue: (state, action) => {
            state.statusFilterValue = action.payload.status;
        },
        setPublisherFilterValue: (state, action) => {
            state.publisherFilterValue = action.payload.publisher;
        },
        refreshTable: (state, action) => {
            state.refreshTable = !state.refreshTable;
        },
        showApproveOrDeclineCampaignDialog: (state, action) => {
            state.approveOrDclineCamapign = {
                id: action.payload.id,
                title: action.payload.title,
                action: action.payload.action,
                showDialog: true,
                publisherId: action.payload.publisherId
            }    
        },
        closeApproveOrDeclineCampaignDialog: (state, action) => {
            state.approveOrDclineCamapign = {
                id: '',
                title: '',
                action: '',
                showDialog: false,
                publisherId: ''
            }   
        }
    }
});

export const { 
    fetchCampaignRequests,
    fetchCampaignRequestsSuccess,
    fetchCampaignRequestsFailed,
    setStatusFilterValue,
    setPublisherFilterValue,
    refreshTable,
    showApproveOrDeclineCampaignDialog,
    closeApproveOrDeclineCampaignDialog,
} = campaignRequestSlice.actions;

export default campaignRequestSlice.reducer;