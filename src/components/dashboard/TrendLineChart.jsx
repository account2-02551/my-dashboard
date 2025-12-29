import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const TrendLineChart = ({ data, year }) => {
    return (
        <div className="lg:col-span-2 flex flex-col gap-4 rounded-lg bg-white dark:bg-white/5 p-6 border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{year}년 지출 항목별 증감 추이</h2>

            <div className="flex-1 min-h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorRent" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorLabor" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorCard" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorServiceFee" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorOther" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} dy={10} interval={0} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#27272a', border: 'none', borderRadius: '8px', color: '#fff' }}
                            labelStyle={{ color: '#9ca3af' }}
                            formatter={(value) => new Intl.NumberFormat('ko-KR').format(value)}
                        />
                        <Area type="monotone" dataKey="rent" name="임차료" stroke="#a855f7" fillOpacity={1} fill="url(#colorRent)" strokeWidth={2} />
                        <Area type="monotone" dataKey="labor" name="인건비" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLabor)" strokeWidth={2} />
                        <Area type="monotone" dataKey="card" name="법인카드" stroke="#ec4899" fillOpacity={1} fill="url(#colorCard)" strokeWidth={2} />
                        <Area type="monotone" dataKey="serviceFee" name="지급수수료" stroke="#10b981" fillOpacity={1} fill="url(#colorServiceFee)" strokeWidth={2} />
                        <Area type="monotone" dataKey="other" name="기타" stroke="#06b6d4" fillOpacity={1} fill="url(#colorOther)" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-center gap-4 mt-2 flex-wrap">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#a855f7' }}></span>
                    <span className="text-xs text-zinc-600 dark:text-zinc-300">임차료</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#3b82f6' }}></span>
                    <span className="text-xs text-zinc-600 dark:text-zinc-300">인건비</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#ec4899' }}></span>
                    <span className="text-xs text-zinc-600 dark:text-zinc-300">법인카드</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#10b981' }}></span>
                    <span className="text-xs text-zinc-600 dark:text-zinc-300">지급수수료</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#06b6d4' }}></span>
                    <span className="text-xs text-zinc-600 dark:text-zinc-300">기타</span>
                </div>
            </div>
        </div>
    );
};

export default TrendLineChart;
