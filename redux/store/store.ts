import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { baseApi } from "../api/baseApi";

// combine reducers
const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
});

// store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(baseApi.middleware),
});

// types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
