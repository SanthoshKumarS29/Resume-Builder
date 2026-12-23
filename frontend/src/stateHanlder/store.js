import { configureStore } from "@reduxjs/toolkit";
import resumeReducer from "./feature/resume/resumeSlice"
import authReducer from "./feature/auth/authSlice"
;
export const store = configureStore({
    reducer: {
        resume: resumeReducer,
        auth: authReducer,
    }
})