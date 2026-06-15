import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import structures from "../../data";
import ContentLeft from './ContentLeft';
import ContentCenter from './ContentCenter';
import ContentRight from './ContentRight';

function Content() {
    return (
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',
                    md: 'repeat(6, 1fr)'
                },
                columnGap: '1vw',
                rowGap: { xs: 2, md: 2 },
                mx: 'auto'
            }}>
                {/* Левая большая картинка - Эйфелева башня */}
                <Box sx={{
                    gridColumn: { xs: '1', md: '1' },
                    gridRow: { xs: '1', md: '1 / 4' },
                    
                }}>
                    <img 
                        src={structures[5].img} 
                        alt={structures[5].title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </Box>

                {/*Эйфелева башня текст */}
                <Box sx={{
                    gridColumn: { xs: '1', md: '2' },
                    gridRow: { xs: '2', md: '1 / 4' }
                }}>
                    <ContentLeft data={structures[5]} />
                </Box>

                {/* Центр - Колизей */}
                <Box sx={{
                    gridColumn: { xs: '1', md: '3 / 5' },
                    gridRow: { xs: '3', md: '1 / 4' }
                }}>
                    <ContentCenter data={structures[4]} />
                </Box>

                {/* Правый верхний  - Лувр */}
                <Box sx={{
                    gridColumn: { xs: '1', md: '5 / 7' },
                    gridRow: { xs: '4', md: '1' }
                }}>
                    <ContentRight data={structures[6]} />
                </Box>

                {/* Правый средний  - Тадж-Махал */}
                <Box sx={{
                    gridColumn: { xs: '1', md: '5 / 7' },
                    gridRow: { xs: '5', md: '2' }
                }}>
                    <ContentRight data={structures[0]} />
                </Box>

                {/* Правый нижний  - Китайская стена */}
                <Box sx={{
                    gridColumn: { xs: '1', md: '5 / 7' },
                    gridRow: { xs: '6', md: '3' }
                }}>
                    <ContentRight data={structures[2]} />
                </Box>
            </Box>
        </Container>
    );
}

export default Content;