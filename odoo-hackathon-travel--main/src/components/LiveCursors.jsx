import React, { useEffect, useState } from 'react';
import { MousePointer2 } from 'lucide-react';

const MOCK_USERS = [
    { id: 'u1', name: 'Rahul', color: '#F0ABFC' }, // Pink
    { id: 'u2', name: 'Simran', color: '#4ADE80' }, // Green
];

export default function LiveCursors() {
    const [positions, setPositions] = useState({
        u1: { x: window.innerWidth * 0.7, y: window.innerHeight * 0.3 },
        u2: { x: window.innerWidth * 0.3, y: window.innerHeight * 0.8 }
    });

    useEffect(() => {
        const moveCursors = () => {
            setPositions(prev => {
                const boundsX = window.innerWidth - 100;
                const boundsY = window.innerHeight - 100;

                let newX1 = prev.u1.x + (Math.random() - 0.5) * 150;
                let newY1 = prev.u1.y + (Math.random() - 0.5) * 150;
                let newX2 = prev.u2.x + (Math.random() - 0.5) * 180;
                let newY2 = prev.u2.y + (Math.random() - 0.5) * 180;

                // Keep inside viewport
                newX1 = Math.max(20, Math.min(newX1, boundsX));
                newY1 = Math.max(20, Math.min(newY1, boundsY));
                newX2 = Math.max(20, Math.min(newX2, boundsX));
                newY2 = Math.max(20, Math.min(newY2, boundsY));

                return {
                    u1: { x: newX1, y: newY1 },
                    u2: { x: newX2, y: newY2 }
                };
            });
        };
        const interval = setInterval(moveCursors, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[999] overflow-hidden hidden sm:block">
            {MOCK_USERS.map(user => (
                <div
                    key={user.id}
                    className="absolute transition-all duration-[2000ms] ease-in-out"
                    style={{
                        left: positions[user.id]?.x || 0,
                        top: positions[user.id]?.y || 0
                    }}
                >
                    <MousePointer2
                        className="w-5 h-5 drop-shadow-md transform -scale-x-100"
                        style={{ fill: user.color, color: 'white', strokeWidth: 1 }}
                    />
                    <div
                        className="absolute left-4 top-4 px-2 py-0.5 rounded text-[10px] font-bold text-slate-900 shadow-md whitespace-nowrap"
                        style={{ backgroundColor: user.color }}
                    >
                        {user.name}
                    </div>
                </div>
            ))}
        </div>
    );
}
