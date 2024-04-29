import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from 'redux-saga';
// import { createLogger } from 'redux-logger';

import rootSaga  from './saga/rootSaga';
import reducer from './reducers/rootReducer';

// const logger = createLogger({
// });

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
        [...getDefaultMiddleware({ thunk: false }), sagaMiddleware]
});

sagaMiddleware.run(rootSaga);


export default store;