import {all, fork, takeEvery} from "redux-saga/effects";
import{doLoginRequest} from "../../reducers/auth/loginSlice";
import {handleLoginRequest} from "../handler/loginHandler";

function* watchAuthentication() {
    yield takeEvery(doLoginRequest.type, handleLoginRequest);
}

export default function* loginSaga() {
    yield all([fork(watchAuthentication)]);
}