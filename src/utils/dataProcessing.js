export const processSheetData = (rawData) => {
    if (!rawData || rawData.length === 0) return {
        kpi: { total: 0, change: 0, budget: 0, cumulative: 0 },
        monthlyTrend: [],
        categoryBreakdown: [],
        trends: []
    };

    // Helper to parse currency string "5,500,000" -> 5500000
    const parseAmount = (val) => {
        if (typeof val === 'number') return val;
        if (!val) return 0;
        return parseFloat(String(val).replace(/[^0-9.-]/g, '')) || 0;
    };

    // Helper to parse percentage "3.7%" -> 3.7
    const parsePercent = (val) => {
        if (typeof val === 'number') return val;
        if (!val) return 0;
        return parseFloat(String(val).replace(/%/g, '')) || 0;
    };

    const processed = rawData.map(row => {
        // Basic fields
        const total = parseAmount(row['월별 소계']);

        // Safety check for date
        const dateVal = row['기간'];
        if (!dateVal || typeof dateVal !== 'string') {
            return null; // Skip invalid rows
        }

        // Parse month safely
        const dateParts = dateVal.split('.');
        const month = dateParts.length > 1 ? dateParts[1].trim() + '월' : dateVal;

        // Categories
        const labor = parseAmount(row['급여']) + parseAmount(row['사대보험']) + parseAmount(row['상여']) + parseAmount(row['제수당']) + parseAmount(row['외주용역비']);
        const rent = parseAmount(row['지급임차료']) + parseAmount(row['사무실 임대료']) + parseAmount(row['창고 사용료']);

        // Corporate Card (H, I, J, K cols: 법인카드_7795, 법인카드_4580, 법인카드_2804, 법인카드_2543)
        const card = parseAmount(row['법인카드_7795']) + parseAmount(row['법인카드_4580']) + parseAmount(row['법인카드_2804']) + parseAmount(row['법인카드_2543']);

        // Service Fee (L, M, N, O, P, Q, R, S, T cols: 지급수수료 related)
        // Note: '지급수수료_구글' and '지급수수료_어도비' were previously in Marketing. Now moving to explicit 'Service Fee' category as requested? 
        // User asked to add "Service Fee details". 
        // L: 지급수수료_노션, M: 지급수수료_구글, N: 지급수수료, O: 지급수수료_모두싸인, P: 지급수수료_채널톡, Q: 지급수수료_Autodesk, R: 지급수수료_Dropbox, S: 지급수수료_Runaway, T: 지급수수료_어도비
        const serviceFee = parseAmount(row['지급수수료_노션']) + parseAmount(row['지급수수료_구글']) + parseAmount(row['지급수수료']) + parseAmount(row['지급수수료_모두싸인']) + parseAmount(row['지급수수료_채널톡']) + parseAmount(row['지급수수료_Autodesk']) + parseAmount(row['지급수수료_Dropbox']) + parseAmount(row['지급수수료_Runaway']) + parseAmount(row['지급수수료_어도비']);

        // Marketing - previously included google/adobe. If users wants specific "Service Fee" category, maybe we keep Marketing as empty? 
        // Or if there are other marketing columns? The current code had '지급수수료_구글' + '지급수수료_어도비' in Marketing.
        // Since these are now in "Service Fee", let's set Marketing to 0 for now as no other columns were specified for it in previous prompts (except '외주용역비' which moved to Labor).
        const marketing = 0;

        // Everything else can be 'Other'
        const other = total - (labor + rent + card + serviceFee + marketing);

        return {
            name: month,
            total: total,
            labor: labor,
            rent: rent,
            card: card,
            serviceFee: serviceFee,
            marketing: marketing,
            other: other > 0 ? other : 0, // Prevent negative if calc is off
            changeRate: parsePercent(row['증감률']),
            cumulative: parseAmount(row['누적 고정비']),
            originalRow: row
        };
    }).filter(item => item !== null && (item.total > 0 || item.name)); // Filter nulls and empty rows


    // Helper to generate category breakdown
    const getCategoryBreakdown = (dataItem) => {
        if (!dataItem) return [];
        return [
            {
                name: '임차료',
                value: dataItem.rent || 0,
                color: '#a855f7',
                details: [
                    { name: '지급임차료 (차량/정수기)', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급임차료']) },
                    { name: '사무실 임대료', value: parseAmount(dataItem.originalRow && dataItem.originalRow['사무실 임대료']) },
                    { name: '창고 사용료', value: parseAmount(dataItem.originalRow && dataItem.originalRow['창고 사용료']) }
                ]
            },
            {
                name: '인건비',
                value: dataItem.labor || 0,
                color: '#3b82f6',
                details: [
                    { name: '급여', value: parseAmount(dataItem.originalRow && dataItem.originalRow['급여']) },
                    { name: '사대보험', value: parseAmount(dataItem.originalRow && dataItem.originalRow['사대보험']) },
                    { name: '상여', value: parseAmount(dataItem.originalRow && dataItem.originalRow['상여']) },
                    { name: '제수당', value: parseAmount(dataItem.originalRow && dataItem.originalRow['제수당']) },
                    { name: '외주용역비', value: parseAmount(dataItem.originalRow && dataItem.originalRow['외주용역비']) }
                ]
            },
            {
                name: '법인카드',
                value: dataItem.card || 0,
                color: '#ec4899', // Pink-500
                details: [
                    { name: '법인카드_7795', value: parseAmount(dataItem.originalRow && dataItem.originalRow['법인카드_7795']) },
                    { name: '법인카드_4580', value: parseAmount(dataItem.originalRow && dataItem.originalRow['법인카드_4580']) },
                    { name: '법인카드_2804', value: parseAmount(dataItem.originalRow && dataItem.originalRow['법인카드_2804']) },
                    { name: '법인카드_2543', value: parseAmount(dataItem.originalRow && dataItem.originalRow['법인카드_2543']) }
                ]
            },
            {
                name: '지급수수료',
                value: dataItem.serviceFee || 0,
                color: '#10b981', // Emerald-500
                details: [
                    { name: '노션', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_노션']) },
                    { name: '구글', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_구글']) },
                    { name: '일반수수료', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료']) },
                    { name: '모두싸인', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_모두싸인']) },
                    { name: '채널톡', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_채널톡']) },
                    { name: 'Autodesk', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_Autodesk']) },
                    { name: 'Dropbox', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_Dropbox']) },
                    { name: 'Runaway', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_Runaway']) },
                    { name: '어도비', value: parseAmount(dataItem.originalRow && dataItem.originalRow['지급수수료_어도비']) }
                ]
            },
            {
                name: '기타',
                value: dataItem.other || 0,
                color: '#06b6d4',
                details: [
                    { name: '보험료', value: parseAmount(dataItem.originalRow && dataItem.originalRow['보험료']) },
                    { name: '통신비', value: parseAmount(dataItem.originalRow && dataItem.originalRow['통신비']) },
                    { name: '수도광열비', value: parseAmount(dataItem.originalRow && dataItem.originalRow['수도광열비']) },
                    { name: '기장수수료', value: parseAmount(dataItem.originalRow && dataItem.originalRow['기장수수료']) },
                    { name: '청소용역', value: parseAmount(dataItem.originalRow && dataItem.originalRow['청소용역']) },
                    { name: '이카운트', value: parseAmount(dataItem.originalRow && dataItem.originalRow['이카운트']) },
                    { name: '에스원', value: parseAmount(dataItem.originalRow && dataItem.originalRow['에스원']) },
                ]
            },
        ];
    };

    // List of unique years in the data (filtering out summary rows)
    const availableYears = [...new Set(processed
        .filter(item =>
            item &&
            item.originalRow &&
            item.originalRow['기간'] &&
            !item.originalRow['기간'].includes('합계') &&
            item.name &&
            !item.name.includes('합계')
        )
        .map(item => item.originalRow['기간'].split('.')[0].trim())
    )].filter(year => /^\d{4}$/.test(year)).sort(); // Ensure it's a 4-digit string

    // Attach categoryBreakdown to ALL items
    const allTrendData = processed.map(item => ({
        ...item,
        categoryBreakdown: getCategoryBreakdown(item)
    }));

    // Grouping helper
    const getYearData = (year) => {
        return allTrendData.filter(item =>
            item && item.originalRow && item.originalRow['기간'] &&
            item.originalRow['기간'].startsWith(year) &&
            !item.name.includes('합계')
        );
    };

    // Determine default year/month based on current date (12th cutoff)
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonthIndex = today.getMonth() + 1; // 1-12
    const currentYear = today.getFullYear().toString();

    let targetMonthNum = currentDay >= 12 ? currentMonthIndex - 1 : currentMonthIndex - 2;
    let targetYear = currentYear;

    if (targetMonthNum < 1) {
        targetMonthNum += 12;
        targetYear = (parseInt(currentYear) - 1).toString();
    }

    const targetMonthName = `${targetMonthNum}월`;
    const targetYearData = getYearData(targetYear).length > 0 ? getYearData(targetYear) : getYearData(availableYears[availableYears.length - 1]);
    const finalTargetYear = getYearData(targetYear).length > 0 ? targetYear : availableYears[availableYears.length - 1];

    const initialTargetIndex = targetYearData.findIndex(d => d.name === targetMonthName);
    const safeTargetIndex = initialTargetIndex !== -1 ? initialTargetIndex : targetYearData.length - 1;
    const initialMonthData = targetYearData[safeTargetIndex] || {};

    return {
        allTrendData,
        availableYears,
        initialYear: finalTargetYear,
        initialMonthIndex: safeTargetIndex,
        getYearData // Function reference
    };
};



export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(amount).replace('₩', '₩');
};

export const formatCompactNumber = (number) => {
    return new Intl.NumberFormat('ko-KR', { notation: "compact", maximumFractionDigits: 1 }).format(number);
};
