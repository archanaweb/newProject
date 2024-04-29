import {all, fork, takeEvery} from "redux-saga/effects";
import{
    fetchCampaigns,
    fetchDropdownCampaigns,
    fetchCategories,
    fetchVerticals
} from "../../reducers/campaign/campaignSlice";

import {
    handleFetchCampaign,
    handleDropdownCampaignsRequest,
    handleCategoriesRequest,
    handleVerticalsRequest
} from "../handler/campaignHandler";

function* watchCampaignAction() {
    yield takeEvery(fetchCampaigns.type, handleFetchCampaign);
    yield takeEvery(fetchDropdownCampaigns.type, handleDropdownCampaignsRequest);
    yield takeEvery(fetchCategories.type, handleCategoriesRequest);
    yield takeEvery(fetchVerticals.type, handleVerticalsRequest);
}

export default function* campaignSaga() {
    yield all([fork(watchCampaignAction)]);
}