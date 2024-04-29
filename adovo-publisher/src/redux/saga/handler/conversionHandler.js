import { call, put } from "redux-saga/effects";
import {
  fetchConversionSuccess,
  fetchConversionFailed
} from "../../reducers/conversion/conversionSlice";

import { requestFetchConversions} from "../request/conversionRequest";

export function* handleFetchConversions(action) {
  try {
    const response = yield call(requestFetchConversions, action.payload);
    const { data } = response;
    yield put(fetchConversionSuccess({data}));
  } catch (error) {
    yield put(fetchConversionFailed({error: error.response.data.message}));   
  }
}
