import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchPublisher, fetchDropdowndPublishers} from "../../reducers/publisher/publisherSlice";
import {handleFetchPublisher, handleDropdownPublishersRequest} from "../handler/publisherHandler";

function* watchPublisherAction() {
    yield takeEvery(fetchPublisher.type, handleFetchPublisher);
    yield takeEvery(fetchDropdowndPublishers.type, handleDropdownPublishersRequest);
}

export default function* publisherSaga() {
    yield all([fork(watchPublisherAction)]);
}