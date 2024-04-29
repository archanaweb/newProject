import {all, fork, takeEvery} from "redux-saga/effects";
import{
    fetchCampaigns,
} from "../../reducers/campaign/campaignSlice";

import {
    handleFetchCampaign,
} from "../handler/campaignHandler";

function* watchCampaignAction() {
    yield takeEvery(fetchCampaigns.type, handleFetchCampaign);
}

export default function* campaignSaga() {
    yield all([fork(watchCampaignAction)]);
}