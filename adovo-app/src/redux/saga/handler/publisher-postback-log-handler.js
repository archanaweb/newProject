import { call, put } from "redux-saga/effects";
import {
  fetchPublisherPostbackLogsSuccess,
  fetchPublisherPostbackLogsFailed
} from "../../reducers/publisher-postback-log/publisher-postback-log-slice";

import { requestFetchPublisherPostbackLogs} from "../request/publisher-postback-log-request";

export function* handleFetchPublisherPostbackLogs(action) {
  try {
    const response = yield call(requestFetchPublisherPostbackLogs, action.payload);
    const { data } = response;
    yield put(fetchPublisherPostbackLogsSuccess({data}));
  } catch (error) {
    yield put(fetchPublisherPostbackLogsFailed({error: error.response.data.message}));   
  }
}
