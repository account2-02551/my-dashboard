import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { formatCompactNumber } from '../../utils/dataProcessing';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MonthlyBarChart = ({ data, year, onPrevYear, onNextYear, canPrevYear, canNextYear }) => {
    const [focusBar, setFocusBar] = React.useState(null);

    // Styling mimics the detailed gradient/hover effects from the HTML
    return (
        <div className="lg:col-span-2 flex flex-col gap-4 rounded-lg bg-white dark:bg-white/5 p-6 border border-zinc-200 dark:border-white/10 shadow-sm dark:shadow-none h-[420px]">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">{year}년 월별 고정비</h2>
                <div className="flex items-center gap-2">
                    <button
                        onClick={onPrevYear}
                        disabled={!canPrevYear}
                        className={`p-1 rounded-full hover:bg-white/10 transition-colors ${!canPrevYear ? 'opacity-30 cursor-not-allowed' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-sm font-medium text-zinc-900 dark:text-white">{year}</span>
                    <button
                        onClick={onNextYear}
                        disabled={!canNextYear}
                        className={`p-1 rounded-full hover:bg-white/10 transition-colors ${!canNextYear ? 'opacity-30 cursor-not-allowed' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#333" opacity={0.2} />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#71717a', fontSize: 12 }}
                            dy={10}
                            interval={0}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#71717a', fontSize: 12 }}
                            tickFormatter={(val) => `₩${val / 1000000}M`}
                            width={80}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    return (
                                        <div className="bg-zinc-800 text-white text-xs px-2 py-1 rounded-md shadow-lg">
                                            {`₩${new Intl.NumberFormat('ko-KR').format(payload[0].value)}`}
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                        <Bar dataKey="total" radius={[4, 4, 0, 0]} onMouseEnter={(data, index) => setFocusBar(index)} onMouseLeave={() => setFocusBar(null)}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={focusBar === index ? '#60a5fa' : '#3b82f6'}
                                    fillOpacity={focusBar === index ? 1 : 0.2}
                                    className="transition-all duration-300 cursor-pointer"
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default MonthlyBarChart;
