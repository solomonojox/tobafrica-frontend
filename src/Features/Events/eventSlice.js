import { createSlice } from "@reduxjs/toolkit";
import { api } from "../../Services/API/api";

const initialState = {
    events: [],
    status: "idle",
};

const eventSlice = createSlice({
    name: "event",
    initialState,
    reducers: {
        setEvents: (state, action) => {
            state.events = action.payload
        }
    },
    extraReducers: (builder) => {
        builder.addMatcher(api.endpoints.getEvents.matchFulfilled, (state, action) => {
            state.events = action.payload
        })
    }
})

export const { setEvents } = eventSlice.actions
export default eventSlice.reducer