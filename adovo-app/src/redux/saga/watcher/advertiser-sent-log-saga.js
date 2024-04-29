import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchAdvertiserSentLogs} from "../../reducers/advertiser-sent-log/advertiser-sent-log-slice";
import {handleFetchAdvertiserSentLogs} from "../handler/advertiser-sent-log-handler";

function* watchAdvertiserSentLogsAction() {
    yield takeEvery(fetchAdvertiserSentLogs.type, handleFetchAdvertiserSentLogs);
}

export default function* advertiserSentLogsSaga() {
    yield all([fork(watchAdvertiserSentLogsAction)]);
}