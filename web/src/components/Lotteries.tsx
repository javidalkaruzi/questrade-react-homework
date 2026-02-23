import { useState, useMemo } from "react";
import { Box, CircularProgress, Grid, TextField } from "@mui/material";

import type { Lottery as LotteryType } from '../types';
import Lottery from "./Lottery";

interface LotteriesProps {
    lotteries: LotteryType[];
    loading: boolean;
    onSelect: (lotteryId: string) => void;
    selectedLotteries: string[];
}

export default function Lotteries({ lotteries, loading, onSelect, selectedLotteries }: LotteriesProps) {
    const [filter, setFilter] = useState("");
    const filteredLotteries = useMemo(() => {
        if (!filter.trim()) return lotteries;
        const q = filter.trim().toLowerCase();
        return lotteries.filter(
            (l) =>
                l.name.toLowerCase().includes(q) ||
                l.prize.toLowerCase().includes(q) ||
                l.type.toLowerCase().includes(q)
        );
    }, [lotteries, filter]);
    const hasLotteries = lotteries && lotteries.length > 0; 

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', gap: 2, width: '100%', height: '100%' }}>
            <h1>Lotteries</h1>
            <Box sx={{ width: '90%', margin: '0 auto' }}>
                {loading && (
                    <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', gap: 2, width: '100%', height: '100%' }}>
                        <CircularProgress size={60} />
                    </Box>
                )}
                {!loading && !hasLotteries && (
                    <Box
                        sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', gap: 2, width: '100%', height: '100%' }}
                    >
                        There are no lotteries currently.
                    </Box>
                )}
                {!loading && hasLotteries && (
                    <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', gap: 5, width: '100%' }}>
                        <TextField
                            variant="outlined"
                            placeholder="Filter by name, prize, or type..."
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            fullWidth
                        />
                        {filteredLotteries.length === 0 && (
                            <Box
                                sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', gap: 2, width: '100%', height: '100%' }}
                            >
                                There are no lotteries currently.
                            </Box>
                        )}
                        {filteredLotteries.length > 0 && (
                            <Grid container spacing={5} sx={{ width: '100%' }} rowSpacing={3} columnSpacing={3}>
                                {filteredLotteries.map((lottery) => (
                                    <Grid size={4} key={lottery.id}>
                                        <Lottery
                                            lottery={lottery} 
                                            onSelect={() => onSelect(lottery.id)} 
                                            selected={selectedLotteries.includes(lottery.id)} 
                                        />
                                    </Grid>
                                ))}
                            </Grid>
                        )}
                    </Box>
                )}
            </Box>
        </Box>
    );
}