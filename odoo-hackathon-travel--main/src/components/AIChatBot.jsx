import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Navigation, MapPin, Mic } from 'lucide-react';

export default function AIChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi there! I'm your GlobeTrotter AI Assistant. Where do you want to travel next?", sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const endOfMessagesRef = useRef(null);

    // Auto-scroll to bottom of chat
    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping, isOpen]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // Add user message
        const newMsg = { id: Date.now(), text: inputValue, sender: 'user' };
        setMessages(prev => [...prev, newMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI response logic
        setTimeout(() => {
            let botResponse = "That sounds like a fantastic destination! I can help you build a day-by-day itinerary and estimate your budget.";

            const lowerInput = newMsg.text.toLowerCase();
            if (lowerInput.includes('paris')) {
                botResponse = "Ah, Paris! 🗼 The City of Light. Make sure to visit the Eiffel Tower, the Louvre, and try some authentic croissants in Montmartre. Shall I add this to your itinerary?";
            } else if (lowerInput.includes('budget') || lowerInput.includes('cost')) {
                botResponse = "I can definitely help optimize your budget. Our Smart Budget tracker can dynamically allocate funds to accommodation vs activities. Just go to the Budget tab!";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponse = "Hello! Ready to plan your next epic voyage?";
            } else if (lowerInput.includes('hackathon')) {
                botResponse = "You guys are going to crush this Hackathon! This project is absolute MAX LEVEL! 🔥🚀";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
            setIsTyping(false);
        }, 1500);
    };

    const toggleVoice = () => {
        if (isListening) return;

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser does not support Voice Recognition.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInputValue(transcript);
            setIsListening(false);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);

        recognition.start();
    };

    return (
        <>
            {/* Floating Action Button */}
            <div className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 transition-transform duration-300 ${isOpen ? 'scale-0' : 'scale-100'}`}>
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-purple-600 to-[#0284C7] text-white flex items-center justify-center shadow-[0_0_20px_rgba(2,132,199,0.5)] hover:shadow-[0_0_30px_rgba(2,132,199,0.7)] hover:-translate-y-1 transition-all touch-target animate-bounce"
                >
                    <Sparkles className="w-6 h-6 sm:w-7 sm:h-7" />
                </button>
            </div>

            {/* Chat Window */}
            <div
                className={`fixed bottom-0 right-0 sm:bottom-8 sm:right-8 w-full h-full sm:w-[380px] sm:h-[600px] z-[60] transition-all duration-300 ease-out origin-bottom-right ${isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10 pointer-events-none'
                    }`}
            >
                <div className="w-full h-full bg-white sm:rounded-3xl shadow-2xl border border-slate-200/60 flex flex-col overflow-hidden">

                    {/* Main Chat Header */}
                    <div className="bg-gradient-to-r from-slate-900 to-[#0F172A] p-4 sm:p-5 flex items-center justify-between text-white shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#0284C7]/20 flex items-center justify-center border border-white/10 relative">
                                <Bot className="w-5 h-5 text-cyan-400" />
                                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full absolute bottom-0 right-0 border-2 border-slate-900" />
                            </div>
                            <div>
                                <h3 className="font-heading font-bold text-sm">Travel AI Guide</h3>
                                <p className="text-[10px] font-mono text-slate-300 tracking-wider">ONLINE - POWERED BY ODOO</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors touch-target"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Quick Suggestions Chips */}
                    <div className="bg-slate-50 border-b border-slate-100 p-3 overflow-x-auto no-scrollbar flex items-center gap-2 shrink-0">
                        <button onClick={() => setInputValue("Plan a trip to Paris")} className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:border-[#0284C7] hover:text-[#0284C7] whitespace-nowrap transition-colors">
                            🇫🇷 Trip to Paris
                        </button>
                        <button onClick={() => setInputValue("How do I manage my budget?")} className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:border-[#0284C7] hover:text-[#0284C7] whitespace-nowrap transition-colors">
                            💰 Budgeting
                        </button>
                        <button onClick={() => setInputValue("We are going to win this Hackathon!")} className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:border-[#0284C7] hover:text-[#0284C7] whitespace-nowrap transition-colors">
                            🏆 Hackathon
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'bot' && (
                                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                                        <Bot className="w-4 h-4 text-slate-600" />
                                    </div>
                                )}

                                <div className={`max-w-[75%] p-3 sm:p-4 rounded-2xl text-sm ${msg.sender === 'user'
                                    ? 'bg-[#0284C7] text-white rounded-tr-sm shadow-md'
                                    : 'bg-white text-slate-700 rounded-tl-sm border border-slate-200 shadow-sm'
                                    }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                                    <Bot className="w-4 h-4 text-slate-600" />
                                </div>
                                <div className="max-w-[75%] p-4 rounded-2xl rounded-tl-sm bg-white border border-slate-200 text-slate-700 shadow-sm flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}
                        <div ref={endOfMessagesRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-slate-100 shrink-0">
                        <form onSubmit={handleSend} className="relative flex items-center gap-2">
                            <button
                                type="button"
                                onClick={toggleVoice}
                                className={`p-3 rounded-xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                            >
                                <Mic className="w-5 h-5" />
                            </button>
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder={isListening ? "Listening..." : "Ask about destinations..."}
                                    className="w-full pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isTyping}
                                    className="absolute right-2 top-1.5 p-2 bg-[#0284C7] text-white rounded-lg hover:bg-[#0369A1] transition-colors disabled:opacity-50 touch-target"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </>
    );
}
