const axios = require('axios');

exports.getAIResponse = async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a message'
            });
        }

        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey) {
            return res.status(500).json({
                success: false,
                message: 'OpenRouter API key is missing'
            });
        }

        const response = await axios.post("https://openrouter.ai/api/v1/chat/completions", {
            "model": "meta-llama/llama-3.3-70b-instruct:free",
            "messages": [
                { "role": "system", "content": "You are a helpful AI assistant for Coursify, an e-learning platform. Help users with their questions about courses, learning paths, and general inquiries." },
                ...history,
                { "role": "user", "content": message }
            ]
        }, {
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": process.env.FRONTEND_URL || "http://localhost:5173",
                "X-Title": "Coursify Assistant"
            }
        });

        const aiMessage = response.data.choices[0].message.content;

        res.status(200).json({
            success: true,
            data: aiMessage
        });
    } catch (error) {
        console.error('AI error details:', error.response?.data || error.message);
        res.status(500).json({
            success: false,
            message: error.response?.data?.error?.message || 'Server error during AI assistance',
            error: error.response?.data || error.message
        });
    }
};
