/* eslint-disable no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";
import { api } from "../../Services/API/api";

const initialState = {
    creator: {},
    status: "idle",
};

const creatorSlice = createSlice({
    name: "creator",
    initialState,
    reducers: {
        setCreator: (state, action) => {
            state.creator = action.payload
        },
        setCreatorDashboard: (state, action) => {
            state.creatorDashboard = action.payload
        }
    },
    extraReducers: (builder) => {
        builder.addMatcher(api.endpoints.getCreatorById.matchFulfilled, (state, action) => {
            state.creator = action.payload
        }),
        builder.addMatcher(api.endpoints.getCreatorById.matchRejected, (state, action) => {
            state.creator = {}
        }),
        builder.addMatcher(api.endpoints.getCreatorById.matchPending, (state, action) => {
            state.status = "loading"
        }),
        builder.addMatcher(api.endpoints.getCreatorDashboard.matchFulfilled, (state, action) => {
            state.creatorDashboard = action.payload
        }),
        builder.addMatcher(api.endpoints.getCreatorDashboard.matchRejected, (state, action) => {
            state.creatorDashboard = {}
        }),
        builder.addMatcher(api.endpoints.getCreatorDashboard.matchPending, (state, action) => {
            state.status = "loading"
        })
    }
})

export const { setCreator } = createSlice.actions
export default creatorSlice.reducer