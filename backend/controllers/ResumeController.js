import { ResumeDetails } from "../models/Resume.js";

//  Create The Resume
export const createResume = async (req, res) => {
    try {
        const {
            personalDetails,
            skills,
            education,
            workExperience,
            certifications
        } = req.body;

        const existingResume = await ResumeDetails.findOne({
            user: req.user._id
        });

        if (existingResume) {
            return res.status(409).json({
                message: "Resume already exists. Please reload your saved resume."
            });
        }

        const newUserResume = new ResumeDetails({
            user: req.user._id,
            personalDetails,
            skills,
            education,
            workExperience,
            certifications
        });
        const savedResume = await newUserResume.save()
        return res.status(201).json(savedResume)
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

export const getResume = async (req, res) => {
    try {
        const resumeData = await ResumeDetails.findOne({ user: req.user._id }).sort({ createdAt: -1 })
        if (!resumeData) {
            return res.status(404).json({
                message: 'Resume Data not found'
            })
        }
        res.set("Cache-Control", "no-store");

        return res.status(200).json(resumeData)
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

export const updateResume = async (req, res) => {
    try{

        const { id } = req.params;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                message: "Invalid resume ID"
            });
        }

        const allowedFields = [
            "personalDetails.name",
            "personalDetails.email",
            "personalDetails.phone",
            "personalDetails.address",
            "personalDetails.github",
            "personalDetails.linkedin",
            "personalDetails.summary",
            "skills",
            "education",
            "workExperience",
            "certifications"
        ];

        const updates = {};

        for(const field of allowedFields){
            if(Object.hasOwn(req.body, field)){
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid changes provided"
            });
        }

        const updatedResume = await ResumeDetails.findByIdAndUpdate(
            {_id: id, user: req.user._id},
            {$set: updates},
            {new: true, runValidators: true}
        )

        if(!updatedResume){
            return res.status(404).json({
                message: "Resume not found"
            });
        }

        return res.status(200).json(updatedResume);

    } catch(error){
        return res.status(400).json({
            message: "Failed to update resume"
        });
    }
}