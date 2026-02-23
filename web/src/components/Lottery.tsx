import { colors } from '@mui/material';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

import type { Lottery as LotteryType } from '../types';

interface LotteryProps {
    lottery: LotteryType;
    onSelect: () => void;
    selected: boolean;
}

const selectedStyles = {
    boxShadow: `inset 0 0 0 2px ${colors.blue[600]}`,
};

export default function Lottery({ lottery, onSelect, selected }: LotteryProps) {
    const isDisabled = lottery.status === 'finished';

    const handleSelect = () => {
        if (isDisabled) {
            return;
        }
    
        onSelect();
    }

    return (
        <Card variant="outlined" onClick={handleSelect} sx={{cursor: "pointer", ...(selected ? selectedStyles : {})}}>
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {lottery.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {lottery.prize}
                </Typography>
            </CardContent>
        </Card>
    );
}