import { useState, useEffect } from 'react';
import { fetchSheetData } from './utils/googleSheet';
import { processSheetData, formatCurrency } from './utils/dataProcessing';
import { Loader2 } from 'lucide-react';
import DashboardLayout from './components/dashboard/DashboardLayout';
import KPICard from './components/dashboard/KPICard';
import MonthlyBarChart from './components/dashboard/MonthlyBarChart';
import CategoryDonutChart from './components/dashboard/CategoryDonutChart';
import TrendLineChart from './components/dashboard/TrendLineChart';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);
  const [selectedYear, setSelectedYear] = useState('2025');

  useEffect(() => {
    fetchSheetData()
      .then((sheetData) => {
        try {
          const processed = processSheetData(sheetData);
          setData(processed);

          if (processed.initialYear) {
            setSelectedYear(processed.initialYear);
          }
          if (processed.initialMonthIndex !== undefined && processed.initialMonthIndex !== -1) {
            setSelectedMonthIndex(processed.initialMonthIndex);
          }
        } catch (err) {
          setError("Failed to process data: " + err.message);
        }
      })
      .catch((err) => {
        setError("Failed to fetch data: " + err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-primary w-10 h-10" />
          <p className="text-zinc-400">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <div className="text-red-500 text-center p-6 border border-red-500/20 bg-red-500/10 rounded-lg">
          <h2 className="text-xl font-bold mb-2">Error Loading Dashboard</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { availableYears, getYearData, allTrendData } = data;

  // Data filtered by selected year
  const currentYearData = getYearData(selectedYear);
  const currentMonthData = currentYearData[selectedMonthIndex] || currentYearData[currentYearData.length - 1] || {};
  const donutData = currentMonthData.categoryBreakdown || [];

  // Year Handlers
  const handlePrevYear = () => {
    const idx = availableYears.indexOf(selectedYear);
    if (idx > 0) {
      setSelectedYear(availableYears[idx - 1]);
      setSelectedMonthIndex(0); // Reset to Jan when year changes
    }
  };

  const handleNextYear = () => {
    const idx = availableYears.indexOf(selectedYear);
    if (idx < availableYears.length - 1) {
      setSelectedYear(availableYears[idx + 1]);
      setSelectedMonthIndex(0);
    }
  };

  // Month Handlers
  const handlePrevMonth = () => {
    if (selectedMonthIndex > 0) {
      setSelectedMonthIndex(prev => prev - 1);
    } else {
      // Wrap to previous year if available
      const yearIdx = availableYears.indexOf(selectedYear);
      if (yearIdx > 0) {
        const prevYear = availableYears[yearIdx - 1];
        const prevYearData = getYearData(prevYear);
        setSelectedYear(prevYear);
        setSelectedMonthIndex(prevYearData.length - 1);
      }
    }
  };

  const handleNextMonth = () => {
    if (selectedMonthIndex < currentYearData.length - 1) {
      setSelectedMonthIndex(prev => prev + 1);
    } else {
      // Wrap to next year if available
      const yearIdx = availableYears.indexOf(selectedYear);
      if (yearIdx < availableYears.length - 1) {
        setSelectedYear(availableYears[yearIdx + 1]);
        setSelectedMonthIndex(0);
      }
    }
  };

  return (
    <DashboardLayout>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <KPICard title="총 월 고정비" value={formatCurrency(currentMonthData.total || 0)} />
        <KPICard title="전월 대비 증감률" value={Math.abs(currentMonthData.changeRate || 0)} change={currentMonthData.changeRate || 0} suffix="%" />
        <KPICard title="전월 대비 증감액" value={formatCurrency(parseAmount(currentMonthData.originalRow && currentMonthData.originalRow['증감액']))} />
        <KPICard title="누적 연간 고정비" value={formatCurrency(currentMonthData.cumulative || 0)} />
      </section>

      <main className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <MonthlyBarChart
          data={currentYearData}
          year={selectedYear}
          onPrevYear={handlePrevYear}
          onNextYear={handleNextYear}
          canPrevYear={availableYears.indexOf(selectedYear) > 0}
          canNextYear={availableYears.indexOf(selectedYear) < availableYears.length - 1}
        />
        <CategoryDonutChart
          data={donutData}
          total={currentMonthData.total || 0}
          title={`${currentMonthData.name || ''} 고정비 비율`}
          onPrev={handlePrevMonth}
          onNext={handleNextMonth}
          canPrev={selectedMonthIndex > 0 || availableYears.indexOf(selectedYear) > 0}
          canNext={selectedMonthIndex < currentYearData.length - 1 || availableYears.indexOf(selectedYear) < availableYears.length - 1}
        />
        <TrendLineChart data={currentYearData} year={selectedYear} />
      </main>
    </DashboardLayout>
  );
}

function parseAmount(val) {
  if (typeof val === 'number') return val;
  if (!val) return 0;
  return parseFloat(String(val).replace(/[^0-9.-]/g, '')) || 0;
}

export default App;
