import { call, put } from "redux-saga/effects";
import {
  fetchMonthlyReportSuccess,
  fetchMonthlyReportFailed
} from "../../reducers/report/monthly-report-slice";

import { requestMonthlyReport} from "../request/monthly-report-request";

export function* handleMonthlyReportRequest(action) {
  try {
    const response = yield call(requestMonthlyReport, action.payload);
    const { data } = response;
    yield put(fetchMonthlyReportSuccess({data}));
  } catch (error) {
    yield put(fetchMonthlyReportFailed({error: error.response.data.message}));   
  }
}
