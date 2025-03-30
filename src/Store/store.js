import { configureStore } from "@reduxjs/toolkit";
import { api } from "../Services/API/api";
import eventReducer from "../Features/Events/eventSlice"

const store = configureStore({
    reducer: {
        [api.reducerPath]: api.reducer,
        events: eventReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware),
});

export default store