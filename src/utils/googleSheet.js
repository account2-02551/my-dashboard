import Papa from 'papaparse';

const GOOGLE_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS82Eb6oRSW8KQx3FFXpfYYFDM-5t6g6E6KHzCoBd-9Dr4UO6NX0f2eU4qQy-_3tta1GVclKpPTGwN6/pub?output=csv';

export const fetchSheetData = async () => {
    try {
        const response = await fetch(`${GOOGLE_SHEET_CSV_URL}&t=${Date.now()}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const text = await response.text();

        return new Promise((resolve, reject) => {
            Papa.parse(text, {
                header: true, // Use first row as headers
                skipEmptyLines: true,
                dynamicTyping: true, // Convert numbers automatically
                complete: (results) => {
                    console.log("Parsed Data:", results.data);
                    resolve(results.data);
                },
                error: (error) => {
                    console.error("Papaparse error:", error);
                    reject(error);
                },
            });
        });
    } catch (error) {
        console.error('Error fetching data:', error);
        return [];
    }
};
