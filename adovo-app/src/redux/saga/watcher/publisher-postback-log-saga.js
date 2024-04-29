import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchPublisherPostbackLogs} from "../../reducers/publisher-postback-log/publisher-postback-log-slice";
import {handleFetchPublisherPostbackLogs} from "../handler/publisher-postback-log-handler";

function* watchPublisherPostbackLogAction() {
    yield takeEvery(fetchPublisherPostbackLogs.type, handleFetchPublisherPostbackLogs);
}

export default function* publisherPostbackLogSaga() {
    yield all([fork(watchPublisherPostbackLogAction)]);
}