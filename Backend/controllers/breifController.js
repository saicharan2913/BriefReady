const Brief = require("../models/breif.js");
const mongoose = require("mongoose");
const { generateProjectBrief } = require("../services/aiService");

const generateBrief = async (req, res) => {
    const originalRequest = req.body?.originalRequest;

    if (typeof originalRequest !== "string" || !originalRequest.trim()) {
        return res.status(400).json({
            success: false,
            message: "originalRequest must be a non-empty string."
        });
    }

    const normalizedRequest = originalRequest.trim();
    let generatedBrief;

    try {
        generatedBrief = await generateProjectBrief(normalizedRequest);
    } catch (error) {
        console.error("Brief generation error:", error);
        return res.status(502).json({
            success: false,
            message: "The AI service could not generate the brief. Please try again."
        });
    }

    try {
        const savedBrief = await Brief.create({
            originalRequest: normalizedRequest,
            projectTitle: generatedBrief.projectTitle,
            projectOverview: generatedBrief.projectOverview,
            confirmedRequirements: generatedBrief.confirmedRequirements,
            unclearRequirements: generatedBrief.unclearRequirements,
            missingDecisions: generatedBrief.missingDecisions || [],
            deliverables: generatedBrief.deliverables,
            clientQuestions: generatedBrief.clientQuestions
        });

        return res.status(201).json({
            success: true,
            message: "Brief generated and saved successfully",
            brief: savedBrief
        });
    } catch (error) {
        console.error("Brief save error:", error);
        return res.status(500).json({
            success: false,
            message: "The brief was generated but could not be saved. Please try again."
        });
    }
};

const getAllBriefs = async (req, res) => { 

    try {
        const briefs = await Brief.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: briefs.length,
            briefs
        });
    } catch (error) {
        console.error("Brief retrieval error:", error);
        return res.status(500).json({
            success: false,
            message: "Saved briefs could not be retrieved. Please try again."
        });
    } 
    
}; 
const getBriefById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid brief ID."
            });
        }

        const brief = await Brief.findById(id);

        if (!brief) {
            return res.status(404).json({
                success: false,
                message: "Brief not found."
            });
        }

        return res.status(200).json({
            success: true,
            brief
        });

    } catch (error) {
        console.error("Get brief error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve brief."
        });
    }
}; 
const updateBrief = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid brief ID."
            });
        }

        const brief = await Brief.findById(id);

        if (!brief) {
            return res.status(404).json({
                success: false,
                message: "Brief not found."
            });
        }

        const allowedFields = [
            "projectTitle",
            "projectOverview",
            "confirmedRequirements",
            "unclearRequirements",
            "missingDecisions",
            "deliverables",
            "clientQuestions"
        ];

        for (const field of allowedFields) {
            if (Object.hasOwn(req.body, field)) {

                const value = req.body[field];

                if (
                    ["confirmedRequirements", "unclearRequirements","missingDecisions",
                     "deliverables", "clientQuestions"].includes(field)
                    && !Array.isArray(value)
                ) {
                    return res.status(400).json({
                        success: false,
                        message: `${field} must be an array.`
                    });
                }

                if (
                    ["projectTitle", "projectOverview"].includes(field)
                    && typeof value !== "string"
                ) {
                    return res.status(400).json({
                        success: false,
                        message: `${field} must be a string.`
                    });
                }

                brief[field] = value;
            }
        }

        await brief.save();

        return res.status(200).json({
            success: true,
            message: "Brief updated successfully.",
            brief
        });

    } catch (error) {
        console.error("Brief update error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update brief."
        });
    }
};


module.exports = { generateBrief, getAllBriefs,  getBriefById,  updateBrief };