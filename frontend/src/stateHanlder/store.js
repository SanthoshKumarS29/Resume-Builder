import { configureStore } from "@reduxjs/toolkit";
import resumeReducer from "./feature/resume/resumeSlice"
;
export const store = configureStore({
    reducer: {
        resume: resumeReducer,
    }
})