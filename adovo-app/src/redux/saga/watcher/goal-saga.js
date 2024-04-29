import {all, fork, takeEvery} from "redux-saga/effects";
import{fetchDropdownGoals, fetchGoals} from "../../reducers/goal/goal-slice";
import {handleFetchGoalsRequest, handleDropdownGoalsRequest} from "../handler/goal-handler";

function* watchGoalAction() {
    yield takeEvery(fetchGoals.type, handleFetchGoalsRequest);
    yield takeEvery(fetchDropdownGoals.type, handleDropdownGoalsRequest);
}

export default function* goalSaga() {
    yield all([fork(watchGoalAction)]);
}