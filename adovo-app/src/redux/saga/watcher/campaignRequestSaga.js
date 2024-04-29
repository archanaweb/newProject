import {all, fork, takeEvery} from "redux-saga/effects";
import{
    fetchCampaignRequests,
} from "../../reducers/campaign/campaignRequestSlice";

import {
    handleFetchCampaignRequests,
} from "../handler/campaignRequestHandler";

function* watchCampaignRequestActions() {
    yield takeEvery(fetchCampaignRequests.type, handleFetchCampaignRequests);
}

export default function* campaignRequestSaga() {
    yield all([fork(watchCampaignRequestActions)]);
}