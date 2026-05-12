
import { applyMiddleware, configureStore } from '@reduxjs/toolkit'
import logger from 'redux-logger'
import weatherReducer from './weather/weatherReducer'
import { createStoreHook } from 'react-redux'

const store = configureStore({
  reducer: weatherReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
})

export default store



//npm i redux-saga
// به جای redux thunk استفاده میشه

// import createSagaMiddleware from 'redux-saga'
//import {watcherSaga} from "./weather/weatherSaga"
// const store =createStore(weatherReducer, composeWithDevTools(applyMiddleware(sagaMiddleware)))
//sagaMiddleware.run(watcherSaga)