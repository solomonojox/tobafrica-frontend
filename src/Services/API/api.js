import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const baseUrl = import.meta.env.VITE_API_BASE_URL;

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: baseUrl }),
    keepUnusedDataFor: 60000,
    endpoints: (builder) => ({
        getEvents: builder.query({
            query: () => "/api/event/getAllEvents",
        }),
        getEventById: builder.query({
            query: (eventId) => `/api/event/getEventById/${eventId}`,
        }),
        getEventByCreatorId: builder.query({
            query: (userId) => `/api/event/getEventsByCreatorId/${userId}`,
        }),
        getEventByAttendeeId: builder.query({
            query: (userId) => `/api/event/getEventByAttendeeId/${userId}`,
        }),
        getUserById: builder.query({
            query: (userId) => `/api/User/getUserById/${userId}`,
        }),
        getDashboardSummary: builder.query({
            query: () => ({
                url: `/api/User/dashboard/summary`,
                method: "GET",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
                },
            }),
        }),
        getDashboardSales: builder.query({
            query: () => ({
                url: `/api/User/sales/yearly-insights`,
                method: "GET",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
                },
            }),
        }),
        getDashboardEventCreatedStat: builder.query({
            query: () => ({
                url: `/api/User/event/createdStat`,
                method: "GET",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
                },
            }),
        }),
        getDashboardSummaryAttendee: builder.query({
            query: () => ({
                url: `/api/User/attendee/dashboard/summary`,
                method: "GET",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
                },
            }),
        }),
        getDashboardEventAttendedStat: builder.query({
            query: () => ({
                url: `/api/User/event/createdStat`,
                method: "GET",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("tobAfricaJwtToken")}`,
                },
            }),
        }),
    }),
});

export const { useGetEventsQuery, useGetEventByIdQuery, useGetEventByCreatorIdQuery, useGetEventByAttendeeIdQuery, useGetUserByIdQuery, useGetDashboardSummaryQuery, useGetDashboardSalesQuery, useGetDashboardEventCreatedStatQuery, useGetDashboardSummaryAttendeeQuery, useGetDashboardEventAttendedStatQuery } = api