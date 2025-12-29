import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCompactNumber, formatCurrency } from '../../utils/dataProcessing';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const CategoryDonutChart = ({ data, total, title, onPrev, onNext, canPrev, canNext }) => {
    const [selectedCategory, setSelectedCategory] = useState(null);

    const handlePieClick = (entry) => {
        if (entry && entry.details) {
            setSelectedCategory(entry);
        }
    };

    return (
        <div className="lg:col-span-1 flex flex-col gap-4 rounded-lg bg-white dark:bg-white/5 p-6 border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none relative">
            <div className="flex items-center justify-between">
                <button
                    onClick={onPrev}
                    disabled={!canPrev}
                    className={`p-1 rounded-full hover:bg-white/10 transition-colors ${!canPrev ? 'opacity-30 cursor-not-allowed' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
                >
                    <ChevronLeft size={20} />
                </button>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{title}</h2>
                <button
                    onClick={onNext}
                    disabled={!canNext}
                    className={`p-1 rounded-full hover:bg-white/10 transition-colors ${!canNext ? 'opacity-30 cursor-not-allowed' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
                >
                    <ChevronRight size={20} />
                </button>
            </div>

            <div className="relative h-48 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Tooltip
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                        <div className="bg-zinc-800 text-white text-xs px-2 py-1 rounded-md shadow-lg border border-white/10">
                                            <p className="font-semibold mb-1">{data.name}</p>
                                            <p>{formatCompactNumber(data.value)} ({((data.value / total) * 100).toFixed(1)}%)</p>
                                            {data.details && <p className="text-zinc-400 mt-1 text-[10px]">Click for details</p>}
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                        <Pie
                            data={data}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                            onClick={handlePieClick}
                            cursor="pointer"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">Total</span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-white">
                        {formatCompactNumber(total)}
                    </span>
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-2 mt-2">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className={`flex items-center justify-between text-sm ${item.details ? 'cursor-pointer hover:bg-white/5 rounded px-1 -mx-1 transition-colors' : ''}`}
                        onClick={() => handlePieClick(item)}
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-zinc-600 dark:text-zinc-300">{item.name}</span>
                        </div>
                        <div className="text-right">
                            <span className="font-medium text-zinc-900 dark:text-white block">
                                {((item.value / total) * 100).toFixed(0)}%
                            </span>
                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block">
                                ₩{formatCompactNumber(item.value)}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Detail Modal */}
            {selectedCategory && (
                <div className="absolute inset-0 z-10 bg-zinc-900/95 backdrop-blur-sm rounded-lg flex flex-col p-4 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedCategory.color }} />
                            <h3 className="text-base font-bold text-white">{selectedCategory.name} 상세</h3>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); setSelectedCategory(null); }}
                            className="text-zinc-400 hover:text-white transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
                        <div className="flex flex-col gap-3">
                            {selectedCategory.details.map((detail, idx) => (
                                <div key={idx} className="flex justify-between items-center text-sm p-2 bg-white/5 rounded border border-white/5">
                                    <span className="text-zinc-300">{detail.name}</span>
                                    <span className="text-white font-medium">{formatCurrency(detail.value)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center">
                        <span className="text-zinc-400 text-sm">합계</span>
                        <span className="text-xl font-bold text-white">{formatCurrency(selectedCategory.value)}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryDonutChart;
