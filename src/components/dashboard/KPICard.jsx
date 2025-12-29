import React from 'react';

const KPICard = ({ title, value, change, isCurrency = false, suffix = '' }) => {
    const isPositive = change > 0;
    const isNegative = change < 0;

    return (
        <div className="flex flex-col gap-2 rounded-lg bg-white/5 p-5 border border-white/10 dark:bg-white/5 bg-white shadow-sm dark:shadow-none">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
            <div className="flex items-end gap-2">
                <p className="text-3xl font-bold text-zinc-900 dark:text-white">{value}{suffix}</p>
                {change !== undefined && change !== null && (
                    <span className={`text-sm font-bold mb-1 ${isPositive ? 'text-red-500' : isNegative ? 'text-green-500' : 'text-zinc-400'}`}>
                        {isPositive ? '+' : ''}{change}%
                    </span>
                )}
            </div>
        </div>
    );
};

export default KPICard;
