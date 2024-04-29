import { call, put } from "redux-saga/effects";
import {
  fetchConversionsSuccess,
  fetchConversionsFailed
} from "../../reducers/conversion/conversions-slice";

import { requestFetchConversions} from "../request/conversion-request";

export function* handleFetchConversion(action) {
  try {
    const response = yield call(requestFetchConversions, action.payload);
    const { data } = response;
    yield put(fetchConversionsSuccess({data}));
  } catch (error) {
    yield put(fetchConversionsFailed({error: error.response.data.message}));   
  }
}
