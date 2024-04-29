import {all, fork, takeEvery} from "redux-saga/effects";
import{ fetchMonthlyReport } from "../../reducers/report/monthly-report-slice";
import { handleMonthlyReportRequest } from "../handler/monthly-report-handler";

function* watchFetchMonthlyReportAction() {
    yield takeEvery(fetchMonthlyReport.type, handleMonthlyReportRequest);
}

export default function* monthlyReportSaga() {
    yield all([fork(watchFetchMonthlyReportAction)]);
}