import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';
import Typography from '@mui/material/Typography';

interface BreadProps {
    name: string;
}

function BreadСrumbs({ name }: BreadProps) {
    return (
        <Breadcrumbs separator="›" aria-label="breadcrumb" sx={{ mt: "15px", ml: 4 }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Typography variant="body1" sx={{ color: 'primary.main', fontWeight: "bold" }}>
                    ГЛАВНАЯ
                </Typography>
            </Link>
            <Typography variant="body1" sx={{ color: "black" }}>
                {name}
            </Typography>
        </Breadcrumbs>
    );
}

export default BreadСrumbs;