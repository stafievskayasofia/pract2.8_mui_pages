import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

interface ContentRightProps {
    data: {
        img: string;
        title: string;
        description: string[];
    };
}

function ContentRight({ data }: ContentRightProps) {
    return (
        <Box sx={{
            display: 'grid',
            gridTemplateColumns: {xs: '1fr', md: 'repeat(2, 1fr)'} }}>
            <Box sx={{ p: 1 }}>
                <Typography variant="h5" sx={{fontWeight: "bold",  textAlign: { md: 'right' }, fontSize: { xs: '3vw', md: '1.5vw' } }}>
                    {data.title}
                </Typography>
                <Typography variant="body2">
                    {data.description[0]}
                </Typography>
                <Box sx={{ textAlign: 'right'}}>
                    <Button variant="contained" size="small">
                        Подробнее
                    </Button>
                </Box>
            </Box>
            <img 
                src={data.img} 
                alt={data.title}
                style={{ width: '100%', height: '100%' }}
            />
        </Box>
    );
}

export default ContentRight;