import { Routes, Route } from "react-router-dom";
import Blog from './Blog';
import Contact from './Contact'
import lotus from './lotus.jpg';

function Home() {
  
  return (
    <>
    <img src={lotus} className="img-fluid d-block col-8 my-5 mx-auto" alt="lotus" ></img>
    <div className=" bg-body-tertiary rounded col-8 my-5 mx-auto  ">
     <h4 className="fst-italic text-center">About</h4> 
     <p className="text-center" style={{ textAlign: "justify" }}> On Presence is an exploration of how presence shapes the way we live, design, travel, and
encounter the world. Through essays and reflections on culture, ethics, and place, the
project considers how attention, restraint, and atmosphere influence both spaces and
everyday life.</p>
      </div>
      <Blog />
     <Contact />
    </>
  );
}
  

export default Home;
