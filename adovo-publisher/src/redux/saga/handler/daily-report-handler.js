import { call, put } from "redux-saga/effects";
import {
  fetchDailyReportSuccess,
  fetchDailyReportFailed
} from "../../reducers/report/daily-report-slice";

import { requestDailyReport} from "../request/daily-report-request";

export function* handleDailyReportRequest(action) {
  try {
    const response = yield call(requestDailyReport, action.payload);
    const { data } = response;
    yield put(fetchDailyReportSuccess({data}));
  } catch (error) {
    yield put(fetchDailyReportFailed({error: error.response.data.message}));   
  }
}
