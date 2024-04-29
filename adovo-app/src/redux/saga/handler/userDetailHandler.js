import { call, put } from "redux-saga/effects";
import { logout } from "../../reducers/auth/loginSlice";
import { fetchUserDetailSuccess, fetchUsersSuccess, fetchUsersFailed,  fetchDropdownUserSuccess} from "../../reducers/auth/userDetailSlice";
import { requestUserDetail, requestFetchUsers, requestDropdownUsers } from "../request/userDetailRequest";

export function* handleUserDetailRequest() {
  try {
    const response = yield call(requestUserDetail);
    const { data } = response;
    yield put(fetchUserDetailSuccess({user: data}));
  } catch (error) {
    yield put(logout());   
  }
}

export function* handleDropdownUserRequest() {
  try {
    const response = yield call(requestDropdownUsers);
    const { data } = response;
    yield put(fetchDropdownUserSuccess({dropdownUsers: data.items}));
  } catch (error) {
    console.log(error);   
  }
}

export function* handleFetchUsers(action) {
  try {
    const response = yield call(requestFetchUsers, action.payload);
    const { data } = response;
    yield put(fetchUsersSuccess({data}));
  } catch (error) {
    yield put(fetchUsersFailed({error: error.response.data.message}));   
  }
}
