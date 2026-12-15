// import { useState } from 'react'
import "./App.css";
import { Routes, Route, Navigate } from "react-router";
import Header from "./components/Header/Header.jsx";
import Layout from "./components/Layout/Layout.jsx";
import RouteProtegee from "./components/RouteProtegee/RouteProtegee.jsx";
import Booking from "./components/Booking/Booking.jsx";
import Connexion from "./pages/Connexion.jsx";
import Reservation from "./pages/Reservation.jsx";
import ConsulterReservations from "./pages/ConsulterReservations.jsx";
import Inscription from "./pages/Inscription.jsx";
import Chat from "./pages/Chat.jsx"
import Adoption from "./pages/Adoption.jsx"


function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* Routes publiques */}
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />

        {/* Routes protégées */}
        <Route element={<RouteProtegee />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/reservation" replace />} />
            <Route path="/reservation" element={<Booking />}>
              <Route index element={<Reservation />} />
              <Route path="consulter" element={<ConsulterReservations />} />
            </Route>

            <Route path="/chat" element={<Chat />} />
          </Route>
          <Route path="/adoption" element={<Adoption />}/>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
 }

export default App;
