import { call, put } from "redux-saga/effects";
import { fetchGoalsSuccess, fetchGoalsFailed, fetchDropdownGoalsSuccess} from "../../reducers/goal/goal-slice";
import { requestFetchGoals, requestDropdownGoals } from "../request/goal-request";

export function* handleDropdownGoalsRequest() {
  try {
    const response = yield call(requestDropdownGoals);
    const { data } = response;
    yield put(fetchDropdownGoalsSuccess({dropdownGoals: data.items}));
  } catch (error) {
    console.log(error);   
  }
}

export function* handleFetchGoalsRequest(action) {
  try {
    const response = yield call(requestFetchGoals, action.payload);
    const { data } = response;
    yield put(fetchGoalsSuccess({data}));
  } catch (error) {
    yield put(fetchGoalsFailed({error: error.response.data.message}));   
  }
}
