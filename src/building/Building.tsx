import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import structures from "../data";
import { useParams} from 'react-router-dom';
import { Container, Typography } from "@mui/material";
import BreadCrumbs from "./components/BreadCrumbs";

function Building() {
    const { id } = useParams();
    const building = structures[Number(id)];

  return (
   <>
    <Navbar active ="1"/>
    <BreadCrumbs name={building.title} />
    <Typography sx={{fontSize: "25px", textAlign: "center", color: "#424242"}}>
          {building.title}
        </Typography>
    <Container maxWidth="lg" sx={{margin: "10px auto" }}>
        <img 
          src={building.img} 
          alt={building.title} 
          style={{ width: '40%', display: 'block', margin: '0 auto' }}
        />
        </Container>
      <Container maxWidth="md" sx={{ textAlign: 'center', my: 4 }}>
        <Typography>
          {building.description[0]}
        </Typography>
      </Container>
    <Footer/>
   </>
  );
}
export default Building;