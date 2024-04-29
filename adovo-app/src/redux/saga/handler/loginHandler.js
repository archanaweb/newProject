import { call, put } from "redux-saga/effects";
import { loginSuccess, loginFailed } from "../../reducers/auth/loginSlice";
import { requestLogin } from "../request/loginRequest";

export function* handleLoginRequest(action) {
  try {
    const response = yield call(requestLogin, action.payload);
    const { data } = response;
    yield put(loginSuccess(data));
  } catch (error) {
    yield put(loginFailed({error: error.response.data.message}));   
  }
}
