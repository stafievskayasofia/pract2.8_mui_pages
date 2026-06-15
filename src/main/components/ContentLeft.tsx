import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

interface ContentLeftProps {
    data: {
        img: string;
        title: string;
        description: string[];
    };
}

function ContentLeft({ data }: ContentLeftProps) {
    return (
        <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="h5" sx={{ fontWeight: "bold", textAlign: 'center', fontSize: { xs: '3vw', lg: '1.5vw' } }}>
                {data.title}
            </Typography>
            <Typography variant="body1" >
                {data.description[0]}
            </Typography>
            <Button variant="contained" size="small">
                Подробнее
            </Button>
        </Box>
    );
}

export default ContentLeft;