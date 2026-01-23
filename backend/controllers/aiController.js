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

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "HTTP-Referer": process.env.FRONTEND_URL || "http://localhost:5173", // Optional, for OpenRouter rankings
                "X-Title": "Coursify Assistant" // Optional
            },
            body: JSON.stringify({
                "model": "meta-llama/llama-3.3-70b-instruct:free",
                "messages": [
                    { "role": "system", "content": "You are a helpful AI assistant for Coursify, an e-learning platform. Help users with their questions about courses, learning paths, and general inquiries." },
                    ...history,
                    { "role": "user", "content": message }
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('OpenRouter error:', data);
            // We return 500 here even if response.status is 401 to avoid 
            // the frontend axios interceptor from redirecting to login.
            return res.status(500).json({
                success: false,
                message: data.error?.message || 'Error from AI service',
                error: data
            });
        }

        const aiMessage = data.choices[0].message.content;

        res.status(200).json({
            success: true,
            data: aiMessage
        });
    } catch (error) {
        console.error('AI error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during AI assistance',
            error: error.message
        });
    }
};
