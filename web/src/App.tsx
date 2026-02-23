import { useState } from 'react';
import { Add } from '@mui/icons-material';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';

import AddLottery from './components/AddLottery';
import Lotteries from './components/Lotteries';
import Register from './components/Register';
import { useLotteries } from './hooks/useLotteries';

import './App.css';

function App() {
  const [selectedLotteries, setSelectedLotteries] = useState<Array<string>>([]);
  const [open, setOpen] = useState<boolean>(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);

  const { lotteries, loading, refetch } = useLotteries();

  const handleOpen = () => {
    setOpen((prev: boolean) => !prev)
  }

  const handleOpenRegisterModal = () => {
    setIsRegisterOpen((prev: boolean) => !prev)
  }

  const handleSelect = (lotteryId: string) => {
    setSelectedLotteries((lotteries) => {
      if (lotteries.includes(lotteryId)) {
        const index = lotteries.indexOf(lotteryId);
        return [...lotteries.slice(0, index), ...lotteries.slice(index + 1)];
      } else {
        return [...lotteries, lotteryId];
      }
    });
  };

  const onRegister = () => {
    setSelectedLotteries([]);
  }

  return (
    <>
      <Box component="div" className="main-container">
        <Lotteries 
          lotteries={lotteries || []} loading={loading} 
          onSelect={handleSelect} 
          selectedLotteries={selectedLotteries} 
        />
        <Box component="div" className="add-button" sx={{ display: 'flex', gap: 1 }}>
          <Fab 
            disabled={selectedLotteries.length === 0}
            color="primary" 
            aria-label="register" 
            size="medium" 
            variant="extended" 
            onClick={handleOpenRegisterModal}
          >
            REGISTER
          </Fab>
          <Fab 
            color="primary" 
            aria-label="add" 
            size="medium" 
            variant="extended" 
            onClick={handleOpen}
          >
            <Add /> ADD LOTTERY
          </Fab>
        </Box>
      </Box>
      <AddLottery open={open} handleOpen={handleOpen} onAdded={refetch} />
      <Register 
        open={isRegisterOpen} 
        handleOpen={handleOpenRegisterModal} 
        lotteries={selectedLotteries} 
        onRegister={onRegister}
      />
    </>
  )
}

export default App
