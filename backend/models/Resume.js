import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
    personalDetails:{
        name:String,
        email:String,
        phone:String,
        address:String,
        github:String,
        linkedin:String,
        summary:String,
    },
    skills:[
        String
    ],
    education:[
        {
            institution:String,
            degree:String,
            fieldofStudy:String,
            graduateDate:String,
        }
    ],
    workExperience:[
        {
            company:String,
            jobTitle:String,
            location:String,
            startDate:String,
            endDate:String,
            description:String,
        }
    ],
    certifications:[
        String
    ],

},{timestamps: true})

export const ResumeDetails = mongoose.model('ResumeDetails', resumeSchema)