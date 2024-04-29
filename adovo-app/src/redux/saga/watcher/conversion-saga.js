import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchConversions} from "../../reducers/conversion/conversions-slice";
import {handleFetchConversion} from "../handler/conversions-handler";

function* watchConversionsAction() {
    yield takeEvery(fetchConversions.type, handleFetchConversion);
}

export default function* conversionsSaga() {
    yield all([fork(watchConversionsAction)]);
}