import { useState, useEffect, useCallback } from 'react';
import getLotteries from '../getLotteries';
import type { Lottery } from '../types';

export function useLotteries() {
    const [lotteries, setLotteries] = useState<Lottery[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchLotteries = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getLotteries();
            setLotteries(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to fetch lotteries'));
            setLotteries(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLotteries();
    }, [fetchLotteries]);

    return { lotteries, loading, error, refetch: fetchLotteries };
}
