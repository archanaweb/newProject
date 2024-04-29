import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchConversion} from "../../reducers/conversion/conversionSlice";
import {handleFetchConversions} from "../handler/conversionHandler";

function* watchFetchConversionAction() {
    yield takeEvery(fetchConversion.type, handleFetchConversions);
}

export default function* conversionSaga() {
    yield all([fork(watchFetchConversionAction)]);
}