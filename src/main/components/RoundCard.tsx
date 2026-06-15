import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';


interface RoundCardProps {
    data: {
        img: string;
        title: string;
        description: string[];
    };
}

function RoundCard({ data }: RoundCardProps) {
    return (
        <Card
            sx={{
                width: 180,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                boxShadow: "none",
            }}
        >
            <CardContent
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    width: "100%",     
                    overflow: "hidden"
                }}
            >
                <CardMedia
                    component="img"
                    src={data.img}
                    alt={data.title}
                    sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "50%",
                        objectFit: "cover",
                    }}
                />

                <Typography variant="subtitle1" sx={{ fontWeight: "bold", textAlign: "center" }}>
                    {data.title}
                </Typography>

                <Typography 
                    variant="body2" 
                    sx={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        width: "100%"
                    }}
                >
                    {data.description[0]}
                </Typography>
            </CardContent>
        </Card>
    );
}


export default RoundCard;