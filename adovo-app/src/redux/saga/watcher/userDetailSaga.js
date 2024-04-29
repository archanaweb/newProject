import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchUserDetail, fetchUsers, fetchDropdownUser} from "../../reducers/auth/userDetailSlice";
import {handleUserDetailRequest, handleFetchUsers, handleDropdownUserRequest} from "../handler/userDetailHandler";

function* watchUserDetailAction() {
    yield takeEvery(fetchUserDetail.type, handleUserDetailRequest);
    yield takeEvery(fetchDropdownUser.type, handleDropdownUserRequest);
    yield takeEvery(fetchUsers.type, handleFetchUsers);
}

export default function* userDetailSaga() {
    yield all([fork(watchUserDetailAction)]);
}