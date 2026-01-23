import { useState, useRef, useEffect } from 'react';
import axios from '../api/axios';
import Draggable from 'react-draggable';
import { FiMessageCircle, FiX, FiSend, FiLoader, FiUser, FiZap, FiMove } from 'react-icons/fi';

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I\'m your Coursify assistant. How can I help you today?' }
    ]);
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);
    const nodeRef = useRef(null); // Added nodeRef for react-draggable

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = { role: 'user', content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const history = messages.slice(1);
            const response = await axios.post('/ai/chat', { message: input, history });

            if (response.data.success) {
                setMessages((prev) => [...prev, { role: 'assistant', content: response.data.data }]);
            }
        } catch (error) {
            console.error('Chat error:', error);
            setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again later.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
            {/* Chat Toggle Button */}
            {!isOpen && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(true);
                    }}
                    className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 bg-primary-600 hover:bg-primary-700 hover:scale-110 text-white"
                >
                    <FiMessageCircle size={28} />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <Draggable
                    nodeRef={nodeRef}
                    handle=".chat-header"
                    bounds="body"
                    cancel="button, input"
                >
                    <div
                        ref={nodeRef} // Attach nodeRef here
                        className="w-[calc(100vw-3rem)] sm:w-96 bg-white rounded-3xl shadow-2xl overflow-hidden border border-surface-100 flex flex-col h-[500px] sm:h-[550px] animate-fade-in-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header (Draggable Handle) */}
                        <div className="chat-header cursor-move bg-gradient-to-r from-primary-600 to-secondary-600 p-5 text-white flex items-center justify-between select-none">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/30">
                                    <FiZap className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Coursify AI</h3>
                                    <div className="flex items-center space-x-1.5">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                        <span className="text-xs text-primary-100 font-medium">Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <FiMove className="text-white/50" title="Drag me" />
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsOpen(false);
                                    }}
                                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                                >
                                    <FiX size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Messages area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-50/50 overscroll-contain">
                            {messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`flex items-end space-x-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-primary-100 text-primary-600' : 'bg-surface-200 text-surface-600'
                                            }`}>
                                            {msg.role === 'user' ? <FiUser size={14} /> : <FiZap size={14} />}
                                        </div>
                                        <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                            ? 'bg-primary-600 text-white rounded-br-none'
                                            : 'bg-white text-surface-800 shadow-sm border border-surface-100 rounded-bl-none'
                                            }`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-surface-100 flex items-center space-x-2">
                                        <FiLoader className="animate-spin text-primary-600" />
                                        <span className="text-sm text-surface-500 font-medium">Thinking...</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-surface-100">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask me anything..."
                                    className="w-full bg-surface-50 border-2 border-surface-100 rounded-2xl py-3 pl-4 pr-12 focus:outline-none focus:border-primary-500 transition-all font-medium text-sm"
                                    disabled={loading}
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || loading}
                                    className={`absolute right-2 p-2 rounded-xl transition-all ${input.trim() && !loading
                                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                                        : 'bg-surface-200 text-surface-400'
                                        }`}
                                >
                                    <FiSend size={18} />
                                </button>
                            </div>
                        </form>
                    </div>
                </Draggable>
            )}
        </div>
    );
};

export default ChatBot;
