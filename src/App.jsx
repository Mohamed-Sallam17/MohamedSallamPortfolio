import "./App.css";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
// import { useEffect } from "react";
// import AOS from 'aos';
// import 'aos/dist/aos.css'; 
import SingleProduct from "./components/SingleProduct";
import ProjectsPage from "./components/ProjectsPage";
import Loader from "./components/Loader";

function App() {
  //   useEffect(() => {
  //   AOS.init({
  //     duration: 1500, // values from 0 to 3000, with step 50ms
  //     once: true,     // whether animation should happen only once - while scrolling down
  //   });
  // }, []);
  return (
    <div className="App">
      <Loader />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path=":projectName" element={<SingleProduct/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
