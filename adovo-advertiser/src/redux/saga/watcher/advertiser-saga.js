import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchAdvertiser} from "../../reducers/advertiser/advertiserSlice";
import {handleFetchAdvertiser} from "../handler/advertiser-handler";

function* watchAdvertiserAction() {
    yield takeEvery(fetchAdvertiser.type, handleFetchAdvertiser);
}

export default function* advertiserSaga() {
    yield all([fork(watchAdvertiserAction)]);
}