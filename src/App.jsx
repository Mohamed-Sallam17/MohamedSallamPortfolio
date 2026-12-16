import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import Loader from "./components/Loader";

const ProjectsPage = lazy(() => import("./components/ProjectsPage"));
const SingleProduct = lazy(() => import("./components/SingleProduct"));
const WebsitesPage = lazy(() => import("./components/WebsitesPage"));

function App() {
  return (
    <div className="App">
      <Loader />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="projects"
            element={
              <Suspense fallback={null}>
                <ProjectsPage />
              </Suspense>
            }
          />
          <Route
            path="websites"
            element={
              <Suspense fallback={null}>
                <WebsitesPage />
              </Suspense>
            }
          />
          <Route
            path=":projectName"
            element={
              <Suspense fallback={null}>
                <SingleProduct />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
