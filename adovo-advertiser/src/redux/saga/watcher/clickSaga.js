import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchClicks} from "../../reducers/click/clickSlice";
import {handleFetchClicks} from "../handler/clickHandler";

function* watchClickAction() {
    yield takeEvery(fetchClicks.type, handleFetchClicks);
}

export default function* clickSaga() {
    yield all([fork(watchClickAction)]);
}