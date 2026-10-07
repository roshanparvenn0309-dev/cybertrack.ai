import { useState, useEffect } from 'react';

const useSearch = (data: any[], query: string) => {
    const [results, setResults] = useState<any[]>([]);

    useEffect(() => {
        if (query) {
            const filteredResults = data.filter(item =>
                Object.values(item).some(value =>
                    String(value).toLowerCase().includes(query.toLowerCase())
                )
            );
            setResults(filteredResults);
        } else {
            setResults(data);
        }
    }, [data, query]);

    return results;
};

export default useSearch;