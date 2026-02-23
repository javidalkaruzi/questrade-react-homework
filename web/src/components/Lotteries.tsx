import { Box, CircularProgress, Grid } from "@mui/material";

import type { Lottery as LotteryType } from '../types';
import Lottery from "./Lottery";

interface LotteriesProps {
    lotteries: LotteryType[];
    loading: boolean;
    onSelect: (lotteryId: string) => void;
    selectedLotteries: string[];
}

export default function Lotteries({ lotteries, loading, onSelect, selectedLotteries }: LotteriesProps) {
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
                {!loading && hasLotteries && <Grid container spacing={5} sx={{ width: '100%' }} rowSpacing={3} columnSpacing={3}>
                    {lotteries.map((lottery) => (
                        <Grid size={4} key={lottery.id}>
                            <Lottery
                                lottery={lottery} 
                                onSelect={() => onSelect(lottery.id)} 
                                selected={selectedLotteries.includes(lottery.id)} 
                            />
                        </Grid>
                    ))}
                </Grid>}
            </Box>
        </Box>
    );
}