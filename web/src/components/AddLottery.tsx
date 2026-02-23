import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { Snackbar, TextField } from '@mui/material';
import { Button } from '@mui/material';
import {  useFormik } from 'formik';
import * as Yup from 'yup';
import {addLottery} from '../lotteryApi';
import { useState } from 'react';

const LotterySchema = Yup.object().shape({
    name: Yup.string().required('Name is required').min(4, 'name must be at least 4 characters'),
    prize: Yup.string().required('Prize is required').min(4, 'prize must be at least 4 characters'),
});

export default function AddLottery({ open, handleOpen, onAdded }: { open: boolean; handleOpen: () => void; onAdded?: () => void }) {
    const [showMessage, setShowMessage] = useState(false);
    const currentForm = useFormik({
        validationSchema: LotterySchema,
        validateOnChange: true,
        isInitialValid: false,
        initialValues: {
            name: '',
            prize: '',
        },
        onSubmit: (values) => {
            addLottery({name: values.name, prize: values.prize}).then(() => {
                handleOpen();
                setShowMessage(true);
                currentForm.resetForm();
                onAdded?.();
            }).catch((error) => {
                console.error(error);
                currentForm.setSubmitting(false);
            });
        },
    });

    return (
        <>
            <Dialog open={open} onClose={handleOpen} maxWidth="sm" fullWidth>
                <form onSubmit={currentForm.handleSubmit}>
                    <DialogTitle>Add a new lottery</DialogTitle>
                    <DialogContent>
                        <Box component="div" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <TextField 
                                label="Lottery name"
                                variant='standard'
                                name="name"
                                value={currentForm.values.name}
                                onChange={currentForm.handleChange}
                                onBlur={currentForm.handleBlur}
                                error={currentForm.touched.name && Boolean(currentForm.errors.name)}
                                helperText={currentForm.touched.name && currentForm.errors.name}
                            />
                            <TextField
                                label="Lottery prize"
                                variant='standard' 
                                name="prize" 
                                value={currentForm.values.prize} 
                                onChange={currentForm.handleChange} 
                                onBlur={currentForm.handleBlur} 
                                error={currentForm.touched.prize && Boolean(currentForm.errors.prize)}
                                helperText={currentForm.touched.prize && currentForm.errors.prize} />
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ justifyContent: 'flex-start', padding: "16px 24px" }}>
                        <Button 
                            type="submit" 
                            variant='contained'
                            color='primary'
                            disabled={currentForm.isSubmitting || !currentForm.isValid}
                        >
                            ADD
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>

            <Snackbar
                open={showMessage}
                autoHideDuration={6000}
                onClose={() => setShowMessage(false)}
                message="Lottery added successfully"
            />
        </>
    );
}