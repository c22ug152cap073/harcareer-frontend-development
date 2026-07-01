import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Registration from "../pages/Registration/Registration";
import Assessment from "../pages/Assessment/assessment";
import Success from "../pages/Success/Success";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<MainLayout />}>

          <Route
            index
            element={<Registration />}
          />
          <Route
            path="register"
            element={<Registration />}
          />

          <Route
            path="assessment"
            element={<Assessment />}
          />

          <Route
            path="success"
            element={<Success />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;