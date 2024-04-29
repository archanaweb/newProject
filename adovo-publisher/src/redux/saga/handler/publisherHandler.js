import { call, put } from "redux-saga/effects";
import {
  fetchPublisherSuccess,
  fetchPublisherFailed,
} from "../../reducers/publisher/publisherSlice";

import { requestFetchPublisher } from "../request/publisherRequest";

export function* handleFetchPublisher() {
  try {
    const response = yield call(requestFetchPublisher);
    const { data } = response;
    yield put(fetchPublisherSuccess({data}));
  } catch (error) {
    yield put(fetchPublisherFailed({error: error.response.data.message}));   
  }
}