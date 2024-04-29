import { call, put } from "redux-saga/effects";
import {
  fetchPublisherSuccess,
  fetchPublisherFailed,
  fetchDropdownPublishersSuccess,
} from "../../reducers/publisher/publisherSlice";

import { requestFetchPublisher, requestDropdownPublishers } from "../request/publisherRequest";

export function* handleFetchPublisher(action) {
  try {
    const response = yield call(requestFetchPublisher, action.payload);
    const { data } = response;
    yield put(fetchPublisherSuccess({data}));
  } catch (error) {
    yield put(fetchPublisherFailed({error: error.response.data.message}));   
  }
}

export function* handleDropdownPublishersRequest() {
  try {
    const response = yield call(requestDropdownPublishers);
    const { data } = response;
    yield put(fetchDropdownPublishersSuccess({dropdownPublishers: data.items}));
  } catch (error) {
    console.log(error);   
  }
}
