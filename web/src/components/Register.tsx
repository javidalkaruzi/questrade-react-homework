import { Dialog, DialogTitle, DialogContent, TextField, Box, Button, DialogActions, Snackbar } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from 'yup';
import { registerToLottery } from "../lotteryApi";
import { useState } from "react";

const RegisterSchema = Yup.object().shape({
    name: Yup.string().min(4).required(),
});

interface RegisterProps {
    open: boolean;
    handleOpen: () => void;
    lotteries: string[];
    onRegister: () => void;
}

export default function Register({ open, handleOpen, lotteries, onRegister }: RegisterProps) {
    const [showMessage, setShowMessage] = useState(false);
    const currentForm = useFormik({
        validationSchema: RegisterSchema,
        validateOnChange: true,
        validateOnMount: true,
        isInitialValid: false,
        initialValues: {
            name: '',
        },
        onSubmit: (values) => {
            Promise
                .all(lotteries.map((lotteryId) =>
                    registerToLottery({ name: values.name, lotteryId }),
                ))
                .then(() => {
                    handleOpen();
                    setShowMessage(true);
                    onRegister();
                    currentForm.resetForm();
                })
                .catch((error) => {
                    console.error(error);
                    currentForm.setSubmitting(false);
                });
        },
    });

    return (
        <>
            <Dialog open={open} onClose={handleOpen} maxWidth="sm" fullWidth>
                <form onSubmit={currentForm.handleSubmit}>
                    <DialogTitle>Register</DialogTitle>
                    <DialogContent>
                        <Box component="div" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <TextField 
                                label="Name"
                                variant='standard'
                                type="text"
                                name="name"
                                value={currentForm.values.name}
                                onChange={currentForm.handleChange}
                                onBlur={currentForm.handleBlur}
                                error={currentForm.touched.name && Boolean(currentForm.errors.name)}
                                helperText={currentForm.touched.name && currentForm.errors.name}
                            />
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ justifyContent: 'flex-start', padding: "16px 24px" }}>
                        <Button 
                            type="submit" 
                            variant='contained'
                            color='primary'
                            disabled={currentForm.isSubmitting || !currentForm.isValid}
                        >
                            REGISTER
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
            <Snackbar
                open={showMessage}
                autoHideDuration={6000}
                onClose={() => setShowMessage(false)}
                message="Registered to lotteries"
            />
        </>
    );
}