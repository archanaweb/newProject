import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchAdvertiser, fetchDropdowndvertiser} from "../../reducers/advertiser/advertiserSlice";
import {handleFetchAdvertiser, handleDropdownAdvertisersRequest} from "../handler/advertiserHandler";

function* watchAdvertiserAction() {
    yield takeEvery(fetchAdvertiser.type, handleFetchAdvertiser);
    yield takeEvery(fetchDropdowndvertiser.type, handleDropdownAdvertisersRequest);
}

export default function* advertiserSaga() {
    yield all([fork(watchAdvertiserAction)]);
}