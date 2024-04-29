import {all, fork, takeEvery} from "redux-saga/effects";
import{ fetchDailyReport } from "../../reducers/report/daily-report-slice";
import { handleDailyReportRequest } from "../handler/daily-report-handler";

function* watchFetchDailyReportAction() {
    yield takeEvery(fetchDailyReport.type, handleDailyReportRequest);
}

export default function* dailyReportSaga() {
    yield all([fork(watchFetchDailyReportAction)]);
}