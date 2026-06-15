import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import structures from "../../data";
import { Link } from 'react-router-dom';

function Gallery() {
  return (
    <Container maxWidth="xl">
      <Box sx={{
        display: 'grid',
        gridTemplateRows: 'repeat(2, 1fr)',
        gridTemplateColumns: {
          xs: '1fr',
          md: 'repeat(4, 1fr)'
        },
        gap: '1vw',
        my: 2,
      }}>
        <Box sx={{
          gridColumn: {
            xs: '1',
            md: '1 / 3'
          },
          gridRow: {
            xs: 'auto',
            md: '1 / 3'
          },
        }}>
          <Link to={"/building/0"}>
            <img
              src={structures[0].img}
              alt={structures[0].title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Link>
        </Box>

        <Box sx={{
          gridColumn: {
            xs: '1',
            md: '3'
          },
          gridRow: {
            xs: 'auto',
            md: '1 / 3'
          },
        }}>
          <Link to={"/building/1"}>
            <img
              src={structures[1].img}
              alt={structures[1].title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Link>
        </Box>

        <Box sx={{
          gridColumn: {
            xs: '1',
            md: '4'
          },
          gridRow: {
            xs: 'auto',
            md: '1'
          },
        }}>
          <Link to={"/building/2"}>
            <img
              src={structures[2].img}
              alt={structures[2].title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Link>
        </Box>

        <Box sx={{
          gridColumn: {
            xs: '1',
            md: '4'
          },
          gridRow: {
            xs: 'auto',
            md: '2'
          },
        }}>
          <Link to={"/building/3"}>
            <img
              src={structures[3].img}
              alt={structures[3].title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Link>
        </Box>
      </Box>
    </Container>
  );
}

export default Gallery;