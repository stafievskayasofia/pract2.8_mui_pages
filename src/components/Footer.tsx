import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function Footer() {
    return (
        <Box sx={{ 
            textAlign: 'center', 
            p: 3, 
            mt: 4,
            bgcolor: '#f5f5f5',
        }}>
            <Typography variant="body2">
                Выполнила Стафиевская София группа Б9123-09.03.04(5)
            </Typography>
        </Box>
    );
}

export default Footer;