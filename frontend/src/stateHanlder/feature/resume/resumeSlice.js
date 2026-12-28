import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    resumeId: null,
    originalData: null,

    personalDetails: {
        name: "",
        email: "",
        phone: "",
        address: "",
        github: "",
        linkedin: "",
        summary: "",
    },
    skills: [""],
    education: [
        {
            institution: "",
            degree: "",
            fieldofStudy: "",
            graduateDate: "",
        },
    ],
    workExperience: [
        {
            jobTitle: "",
            company: "",
            location: "",
            startDate: "",
            endDate: "",
            description: "",
        },
    ],
    certifications: [""],
};

const resumeSlice = createSlice({
    name: "resume",
    initialState,
    reducers: {
        updatePersonalDetails: (state, action) => {
            const { name, value } = action.payload;
            state.personalDetails[name] = value;
        },

        addSkill: (state) => {
            state.skills.push("");
        },

        removeSkill: (state, action) => {
            state.skills.splice(action.payload, 1);
        },

        updateSkill: (state, action) => {
            const { index, value } = action.payload;
            state.skills[index] = value;
        },

        addEducation: (state) => {
            state.education.push({
                institution: "",
                degree: "",
                fieldofStudy: "",
                graduateDate: "",
            })
        },

        removeEducation: (state, action) => {
            state.education.splice(action.payload, 1);
        },

        updateEducation: (state, action) => {
            const { index, field, value } = action.payload;
            state.education[index][field] = value
        },

        addWorkExperience: (state) => {
            state.workExperience.push({
                company: "",
                jobTitle: "",
                location: "",
                startDate: "",
                endDate: "",
                description: "",
            })
        },

        removeWorkExperience: (state, action) => {
            state.workExperience.splice(action.payload, 1);
        },

        updateWorkExperience: (state, action) => {
            const { index, field, value } = action.payload;
            state.workExperience[index][field] = value
        },

        addCertificate: (state) => {
            state.certifications.push("");
        },

        removeCertificate: (state, action) => {
            state.certifications.splice(action.payload, 1)
        },

        updateCertificate: (state, action) => {
            const { index, value } = action.payload;
            state.certifications[index] = value
        },

        setResumeData: (state, action) => {
            const data = action.payload;

            state.resumeId = data._id ?? null;

            console.log('resume Data', data)

            const resumeFields = {
                personalDetails: {
                    ...initialState.personalDetails,
                    ...data.personalDetails
                },
                skills: data.skills ?? initialState.skills,
                education: data.education ?? initialState.education,
                workExperience:
                    data.workExperience ?? initialState.workExperience,
                certifications:
                    data.certifications ?? initialState.certifications
            };

            Object.assign(state, resumeFields);

            state.originalData = JSON.parse(
                JSON.stringify(resumeFields)
            );

        },

        resetForm: () => initialState,
        resetResume: () => initialState
    }
})

export const {
    updatePersonalDetails,
    addSkill,
    removeSkill,
    updateSkill,
    addEducation,
    removeEducation,
    updateEducation,
    addWorkExperience,
    removeWorkExperience,
    updateWorkExperience,
    addCertificate,
    removeCertificate,
    updateCertificate,
    resetForm,
    setResumeData,
    resetResume
} = resumeSlice.actions;

export default resumeSlice.reducer;