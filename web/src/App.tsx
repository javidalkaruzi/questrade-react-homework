import { useState } from 'react';
import { Add } from '@mui/icons-material';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';

import AddLottery from './components/AddLottery';

import './App.css';

function App() {
  const [open, setOpen] = useState<boolean>(false);

  const handleOpen = () => {
    setOpen((prev: boolean) => !prev)
  }

  return (
    <>
      <Box component="div" className="main-container">
        <Box component="div" className="add-button">
          <Fab color="primary" aria-label="add" size="medium" variant="extended" onClick={handleOpen}>
            <Add /> ADD LOTTERY
          </Fab>
        </Box>
      </Box>
      <AddLottery open={open} handleOpen={handleOpen} />
    </>
  )
}

export default App
