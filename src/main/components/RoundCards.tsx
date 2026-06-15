import Container from '@mui/material/Container';
import RoundCard from "./RoundCard";
import structures from "../../data";

function RoundCards() {
    const cardsData = [structures[0], structures[1], structures[2], structures[3], structures[4]];

    return (
        <Container 
            maxWidth="xl" 
            sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: {
                    xs: "center",
                    sm: "space-between"
                },
                gap: 2,
                my: 4,
                
            }}>
            {cardsData.map((card, index) => (
                <RoundCard key={index} data={card} />
            ))}
        </Container>
    );
}

export default RoundCards;