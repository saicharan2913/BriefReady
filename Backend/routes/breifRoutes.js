const express = require("express");
const router = express.Router();

const {
    generateBrief,
    getAllBriefs,
      getBriefById,    updateBrief
} = require("../controllers/breifController.js");
const { testGemini } = require("../services/aiService");

router.post("/generate", generateBrief);
router.get("/", getAllBriefs);

router.get("/test-ai", async (req, res) => {
    try {
        const result = await testGemini();
        res.json({
            success: true,
            message: result
        });
    } catch (error) {
        console.error("Gemini test error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}); 
router.get("/:id", getBriefById);
router.put("/:id", updateBrief);

module.exports = router;