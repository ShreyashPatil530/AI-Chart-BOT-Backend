const Chat = require('../models/Chat');
const Groq = require('groq-sdk');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// @desc    Process chat message and get AI response
// @route   POST /api/chat
// @access  Public
const processMessage = async (req, res) => {
    const { sessionId, prompt } = req.body;

    if (!prompt || !sessionId) {
        return res.status(400).json({ success: false, message: 'Please provide prompt and sessionId' });
    }

    try {
        // 1. Get AI Response from Groq
        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
        });

        const aiResponse = chatCompletion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

        // 2. Find or Create Chat Session
        let chat = await Chat.findOne({ sessionId });

        const newMessages = [
            { sender: 'user', text: prompt },
            { sender: 'ai', text: aiResponse }
        ];

        if (!chat) {
            chat = new Chat({
                sessionId,
                messages: newMessages
            });
        } else {
            chat.messages.push(...newMessages);
        }

        await chat.save();

        res.status(200).json({
            success: true,
            data: aiResponse
        });
    } catch (err) {
        console.error(`Groq/DB Error: ${err.message}`);
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
};

// @desc    Get chat history for a session
// @route   GET /api/chat/history/:sessionId
// @access  Public
const getChatHistory = async (req, res) => {
    try {
        const chat = await Chat.findOne({ sessionId: req.params.sessionId });

        if (!chat) {
            return res.status(404).json({ success: false, message: 'No history found' });
        }

        res.status(200).json({
            success: true,
            data: chat.messages
        });
    } catch (err) {
        console.error(`History Error: ${err.message}`);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

module.exports = {
    processMessage,
    getChatHistory
};
