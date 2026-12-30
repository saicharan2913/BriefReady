const mongoose = require("mongoose");

const confirmedRequirementSchema = new mongoose.Schema({
    requirement: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    originalReference: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    }
}, { _id: false });

const unclearRequirementSchema = new mongoose.Schema({
    requirement: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    reason: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    originalReference: {
        type: String,
        default: "",
        trim: true
    }
}, { _id: false }); 
const missingDecisionSchema = new mongoose.Schema({
    decision: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    whyItMatters: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    originalReference: {
        type: String,
        default: "",
        trim: true
    }
}, { _id: false });

const deliverableSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    description: {
        type: String,
        default: "",
        trim: true
    },
    completed: {
        type: Boolean,
        default: false
    }
}, { _id: false });

const clientQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    relatedRequirement: {
        type: String,
        default: "",
        trim: true
    }
}, { _id: false });

const briefSchema = new mongoose.Schema({
    originalRequest: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    projectTitle: {
        type: String,
        required: true,
        trim: true,
        minlength: 1
    },
    projectOverview: {
        type: String,
        
        default: "",
        trim: true
    },
    confirmedRequirements: {
        type: [confirmedRequirementSchema],
        default: []
    },
    unclearRequirements: {
        type: [unclearRequirementSchema],
        default: []
    },
    missingDecisions: {
    type: [missingDecisionSchema],
    default: []
},
    deliverables: {
        type: [deliverableSchema],
        default: []
    },
    clientQuestions: {
        type: [clientQuestionSchema],
        default: []
    }
}, { timestamps: true });

module.exports = mongoose.models.Brief || mongoose.model("Brief", briefSchema);