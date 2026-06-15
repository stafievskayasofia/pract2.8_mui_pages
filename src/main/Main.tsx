import Navbar from "../components/Navbar";
import Gallery from "./components/Gallery";
import Content from "./components/Content";
import RoundCards from "./components/RoundCards";
import Footer from "../components/Footer";
function Main() {
  return (
     <div>
       <Navbar active="1"/>
       <Gallery/>
       <RoundCards/>
       <Content/>
       <Footer/>
     </div>
   );
}
export default Main;