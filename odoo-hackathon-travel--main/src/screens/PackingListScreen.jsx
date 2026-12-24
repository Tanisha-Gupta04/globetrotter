import React, { useState, useEffect } from 'react';
import { Package, CheckSquare, Square, Plus, Trash2, Sparkles, Navigation, CloudLightning } from 'lucide-react';
import confetti from 'canvas-confetti';

const DEFAULT_ITEMS = [
    { id: '1', category: 'Documents', text: 'Passport', checked: true },
    { id: '2', category: 'Documents', text: 'Flight Tickets', checked: false },
    { id: '3', category: 'Tech', text: 'Universal Power Adapter', checked: true },
    { id: '4', category: 'Clothing', text: 'Comfortable Sneakers', checked: false }
];

export default function PackingListScreen({ trip, onNavigate }) {
    const [items, setItems] = useState(DEFAULT_ITEMS);
    const [isGenerating, setIsGenerating] = useState(false);
    const [newItemText, setNewItemText] = useState('');
    const [newItemCategory, setNewItemCategory] = useState('Clothing');

    const handleToggle = (id) => {
        setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
    };

    const handleDelete = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    const handleAdd = () => {
        if (!newItemText.trim()) return;
        const newItem = {
            id: Date.now().toString(),
            category: newItemCategory,
            text: newItemText,
            checked: false
        };
        setItems([...items, newItem]);
        setNewItemText('');
    };

    const generateAIPackingList = () => {
        setIsGenerating(true);
        // Simulate AI API call
        setTimeout(() => {
            let cities = trip?.stops?.map(s => s.cityName).join(', ') || 'your destination';
            let addedItems = [
                { id: `ai-1`, category: 'Clothing', text: 'Light Jacket (Weather is 15°C at night)', checked: false },
                { id: `ai-2`, category: 'Tech', text: 'High-capacity Power Bank for long walks', checked: false },
                { id: `ai-3`, category: 'Toiletries', text: 'Travel-size Sunscreen (High UV index expected)', checked: false },
                { id: `ai-4`, category: 'Documents', text: `Local currency for ${cities}`, checked: false },
            ];
            setItems([...items, ...addedItems]);
            setIsGenerating(false);
            confetti({ particleCount: 150, spread: 80, origin: { y: 0.3 } });
        }, 2500);
    };

    // Group items
    const categories = [...new Set(items.map(i => i.category))];

    return (
        <div className="space-y-6 sm:space-y-8 pb-16 min-w-0">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="badge-ocean text-[10px]">SMART PACKING LIST</span>
                        {trip && <span className="text-xs font-mono text-slate-500">FOR {trip.name?.toUpperCase()}</span>}
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0F172A]">
                        Luggage & Essentials
                    </h1>
                </div>

                <button
                    onClick={generateAIPackingList}
                    disabled={isGenerating}
                    className="btn-primary bg-purple-600 hover:bg-purple-700 text-white font-heading font-bold text-sm px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                >
                    <Sparkles className="w-5 h-5" />
                    <span>{isGenerating ? 'AI is Analyzing Trip...' : 'Auto-Generate with AI'}</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main List */}
                <div className="lg:col-span-2 space-y-6">
                    {categories.map(category => (
                        <div key={category} className="saas-card p-5 sm:p-6 space-y-4">
                            <h3 className="text-lg font-heading font-bold text-[#0F172A] flex items-center gap-2 border-b border-slate-100 pb-2">
                                <Package className="w-5 h-5 text-[#0284C7]" />
                                {category}
                            </h3>
                            <div className="space-y-2">
                                {items.filter(i => i.category === category).map(item => (
                                    <div key={item.id} className="flex flex-row items-center justify-between gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors">
                                        <button onClick={() => handleToggle(item.id)} className="flex items-center gap-3 text-left">
                                            {item.checked ? (
                                                <CheckSquare className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                            ) : (
                                                <Square className="w-5 h-5 text-slate-300 flex-shrink-0" />
                                            )}
                                            <span className={`text-sm font-medium ${item.checked ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                                                {item.text}
                                            </span>
                                        </button>
                                        <button onClick={() => handleDelete(item.id)} className="text-slate-400 hover:text-red-500 p-2 opacity-0 hover:opacity-100 [&:hover]:opacity-100 group-hover:opacity-100 transition-opacity">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Add Item Form */}
                    <div className="saas-card p-5 sm:p-6">
                        <h3 className="font-heading font-bold text-lg mb-4">Add Custom Item</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-mono text-slate-500 mb-1 block">CATEGORY</label>
                                <select
                                    value={newItemCategory}
                                    onChange={(e) => setNewItemCategory(e.target.value)}
                                    className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-[#0284C7]"
                                >
                                    <option value="Documents">Documents</option>
                                    <option value="Tech">Tech</option>
                                    <option value="Clothing">Clothing</option>
                                    <option value="Toiletries">Toiletries</option>
                                    <option value="Misc">Misc</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-mono text-slate-500 mb-1 block">ITEM NAME</label>
                                <input
                                    type="text"
                                    value={newItemText}
                                    onChange={(e) => setNewItemText(e.target.value)}
                                    placeholder="E.g. Sunglasses"
                                    className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-[#0284C7]"
                                />
                            </div>
                            <button
                                onClick={handleAdd}
                                className="w-full btn-ocean py-2.5 flex items-center justify-center gap-2 rounded-xl"
                            >
                                <Plus className="w-4 h-4" />
                                Add to List
                            </button>
                        </div>
                    </div>

                    {/* AI Info Widget */}
                    <div className="relative p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-purple-600 to-[#0284C7] text-white shadow-xl overflow-hidden">
                        <div className="relative z-10 space-y-3">
                            <CloudLightning className="w-8 h-8 text-white/90" />
                            <h3 className="font-heading font-bold text-xl">Smart Weather Prep</h3>
                            <p className="text-sm text-white/80 leading-relaxed">
                                Click the <strong>Auto-Generate with AI</strong> button to let our intelligent engine analyze your itinerary and suggest the perfect packing list for your destinations.
                            </p>
                        </div>
                        <div className="absolute top-0 right-0 p-8 opacity-10 blur-xl">
                            <Sparkles className="w-32 h-32" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
