import React from 'react';

const DashboardLayout = ({ children }) => {
    return (
        <div className="relative flex min-h-screen w-full flex-col p-4 sm:p-6 lg:p-8">
            <div className="flex-1">
                <header className="mb-6">
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">연간 고정비 모니터링 대시보드</h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">내부 재무팀을 위한 대시보드입니다.</p>
                </header>
                {children}
            </div>
        </div>
    );
};

export default DashboardLayout;
