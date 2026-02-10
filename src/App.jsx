import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Developers from "./pages/Developers";
import AddDeveloper from "./pages/AddDeveloper";
import EditDeveloper from "./pages/EditDeveloper";
import DeveloperDetails from "./pages/DeveloperDetails";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  const [developers, setDevelopers] = useState([
    {
      id: 1,
      name: "Arun",
      role: "React Developer",
      price: 15000,
      image: "https://i.pravatar.cc/150?img=3",
    },
    {
      id: 2,
      name: "Priya",
      role: "Node.js Developer",
      price: 18000,
      image: "https://i.pravatar.cc/150?img=5",
    },
    {
      id: 3,
      name: "Karthik",
      role: "Full Stack Developer",
      price: 20000,
      image: "https://i.pravatar.cc/150?img=7",
    },
    {
      id: 4,
      name: "Sonia",
      role: "UI/UX Designer",
      price: 12000,
      image: "https://i.pravatar.cc/150?img=9",
    },
    {
      id: 5,
      name: "Ravi",
      role: "Angular Developer",
      price: 17000,
      image: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: 6,
      name: "Anita",
      role: "Python Developer",
      price: 16000,
      image: "https://i.pravatar.cc/150?img=13",
    },
    {
      id: 7,
      name: "Vikram",
      role: "Java Developer",
      price: 19000,
      image: "https://i.pravatar.cc/150?img=15",
    },
    {
      id: 8,
      name: "Meena",
      role: "Mobile App Developer",
      price: 15000,
      image: "https://i.pravatar.cc/150?img=17",
    },
    {
      id: 9,
      name: "Kumar",
      role: "DevOps Engineer",
      price: 22000,
      image: "https://i.pravatar.cc/150?img=19",
    },
    {
      id: 10,
      name: "Neha",
      role: "Data Scientist",
      price: 20000,
      image: "https://i.pravatar.cc/150?img=21",
    },
    {
      id: 11,
      name: "Ajay",
      role: "Backend Developer",
      price: 17000,
      image: "https://i.pravatar.cc/150?img=23",
    },
    {
      id: 12,
      name: "Ritu",
      role: "Frontend Developer",
      price: 16000,
      image: "https://i.pravatar.cc/150?img=25",
    },
  ]);


  return (
    <>
    
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/developers"
          element={
            <Developers developers={developers} setDevelopers={setDevelopers} />
          }
        />

        <Route
          path="/add"
          element={
            <ProtectedRoute>
              <AddDeveloper
                developers={developers}
                setDevelopers={setDevelopers}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <EditDeveloper
                developers={developers}
                setDevelopers={setDevelopers}
              />
            </ProtectedRoute>
          }
        />

        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/developer/:id"
          element={<DeveloperDetails developers={developers} />}
        />

        <Route path="/login" element={<Login />} />
      </Routes>
    </>
    
  );
}

export default App;
