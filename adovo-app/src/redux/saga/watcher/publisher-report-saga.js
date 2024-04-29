import {all, fork, takeEvery} from "redux-saga/effects";
import{ fetchPublisherReport } from "../../reducers/report/publisher-report-slice";
import { handlePublisherReportRequest } from "../handler/publisher-report-handler";

function* watchFetchPublisherReportAction() {
    yield takeEvery(fetchPublisherReport.type, handlePublisherReportRequest);
}

export default function* publisherReportSaga() {
    yield all([fork(watchFetchPublisherReportAction)]);
}