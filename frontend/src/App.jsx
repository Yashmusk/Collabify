import "./App.css";
import Home from "./Homepage/Home";
import Footer from "./Homepage/Footer";
import Middlepage from "./Homepage/Middlepage";
import Login from "./RegisterLogin/Login";
import { Routes, Route } from "react-router-dom";
import Register from "./RegisterLogin/Register";
import CollabifyDashboard from "./Dashboard/CollabifyDashboard";

function App() {
  return (
    <div className="app-container">
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Middlepage />
              <Footer />
            </>
          }
        />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/collabify" element={<CollabifyDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
