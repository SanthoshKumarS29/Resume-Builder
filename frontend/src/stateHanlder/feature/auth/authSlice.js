import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import axios from "axios";

export const checkAuth = createAsyncThunk("auth/checkAuth", async (_, { rejectWithValue }) => {
    const token = localStorage.getItem("token");
    // before
    // if (!token) {
    //     return rejectWithValue("No token found");
    // }
    if (!token) {
        return {
            token: null,
            user: null
        };
    }

    try {
        const response = await axios.get("http://localhost:1000/api/route/me", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return {
            token,
            user: response.data.user
        }
    } catch (error) {
        if (error.response?.status === 401 || error.response?.status === 404) {
            localStorage.removeItem("token");
        }
        return rejectWithValue(error.response.data.message || "Failed to authenticate");
    }
})

const initialState = {
    user: null,
    token: localStorage.getItem("token"),
    isAuthenticated: false,
    isCheckingAuth: true,
    error: null
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            state.isCheckingAuth = false;
            state.error = null;
        },

        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.isCheckingAuth = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(checkAuth.pending, (state) => {
                state.isCheckingAuth = true;
                state.error = null;
            })
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = Boolean(
                    action.payload.user && action.payload.token
                );
;
                state.isCheckingAuth = false;
                state.error = null;
            })
            .addCase(checkAuth.rejected, (state, action) => {
                state.user = null;
                state.token = null;
                state.isAuthenticated = false;
                state.isCheckingAuth = false;
                state.error = action.payload || "Failed to authenticate";
            });
    }
})

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;