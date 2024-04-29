import { call, put } from "redux-saga/effects";
import {
  fetchPublisherReportSuccess,
  fetchPublisherReportFailed
} from "../../reducers/report/publisher-report-slice";

import { requestPublisherReport} from "../request/publisher-report-request";

export function* handlePublisherReportRequest(action) {
  try {
    const response = yield call(requestPublisherReport, action.payload);
    const { data } = response;
    yield put(fetchPublisherReportSuccess({data}));
  } catch (error) {
    yield put(fetchPublisherReportFailed({error: error.response.data.message}));   
  }
}
