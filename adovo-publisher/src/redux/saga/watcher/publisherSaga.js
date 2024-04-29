import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchPublisher} from "../../reducers/publisher/publisherSlice";
import {handleFetchPublisher} from "../handler/publisherHandler";

function* watchPublisherAction() {
    yield takeEvery(fetchPublisher.type, handleFetchPublisher);
}

export default function* publisherSaga() {
    yield all([fork(watchPublisherAction)]);
}