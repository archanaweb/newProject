import {all, fork, takeEvery} from "redux-saga/effects";
import{
    fetchCampaignDropdown,
    fetchAdvertiserDropdown,
    fetchManagerDropdown
} from "../../reducers/dropdown/dropdownSlice";
import {
    handleRequestCampaignDropdown,
    handleRequestAdvertiserDropdown,
    handleRequestManagerDropdown
} from "../handler/dropdownHandler";

function* watchDropdownAction() {
    yield takeEvery(fetchCampaignDropdown.type, handleRequestCampaignDropdown);
    yield takeEvery(fetchAdvertiserDropdown.type, handleRequestAdvertiserDropdown);
    yield takeEvery(fetchManagerDropdown.type, handleRequestManagerDropdown);
}

export default function* dropdownSaga() {
    yield all([fork(watchDropdownAction)]);
}