import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// DEMO FALLBACK RESPONSES
const fallback = {
    design: `
Here is a beautiful interior design suggestion!

1. Theme: Modern and Minimalist.
2. Furniture: Choose space-saving and comfortable furniture.
3. Walls: Use soft neutral colours.
4. Lighting: Add warm LED lights.
5. Decoration: Add indoor plants, wall art and soft cushions.

This design creates a comfortable and elegant living space.
`,

    colour: `
Here are some beautiful interior colour combinations!

1. Lavender + White: Soft and peaceful.
2. Beige + Brown: Warm and elegant.
3. Sage Green + Cream: Natural and refreshing.
4. Pastel Blue + White: Calm and spacious.

Recommendation: Choose colours according to your room size and natural lighting.
`,

    budget: `
Here are some budget-friendly interior ideas!

1. Furniture: Choose multipurpose furniture.
2. Decoration: Use affordable wall art and indoor plants.
3. Lighting: Use energy-efficient LED lights.
4. Storage: Use floating shelves.
5. Shopping: Prioritize essential furniture first.

Recommendation: Focus on functionality before decoration.
`
};

router.post("/assistant", async (req, res) => {

    try {

        const { prompt, feature } = req.body;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                message: "Please enter your question."
            });
        }

        const instructions = {
            design: "You are Nestora AI, an expert interior designer. Give practical and creative interior design recommendations according to the user's requirements.",

            colour: "You are Nestora AI Colour Expert. Suggest beautiful colour combinations for interiors and explain why they work.",

            budget: "You are Nestora Smart Budget Planner. Suggest furniture and decoration ideas according to the user's budget."
        };

        const systemInstruction =
            instructions[feature] || instructions.design;

        try {

            // LIVE GEMINI AI
            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: prompt,
                config: {
                    systemInstruction
                }
            });

            return res.json({
                success: true,
                reply: response.text,
                source: "Gemini AI"
            });

        } catch (error) {

            console.log("Gemini unavailable. Using demo fallback.");

            // FALLBACK RESPONSE
            return res.json({
                success: true,
                reply: fallback[feature] || fallback.design,
                source: "Demo Fallback"
            });

        }

    } catch (error) {

        console.error("AI Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });

    }

});

export default router;