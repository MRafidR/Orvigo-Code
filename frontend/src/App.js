import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StickyButtons from "./components/StickyButtons";
import Home from "./pages/Home";
import ACRepair from "./pages/ACRepair";
import GeyserRepair from "./pages/GeyserRepair";
import RefrigeratorRepair from "./pages/RefrigeratorRepair";
import WashingMachineRepair from "./pages/WashingMachineRepair";
import WaterPurifierRepair from "./pages/WaterPurifierRepair";
import OtherAppliances from "./pages/OtherAppliances";
import ThankYou from "./pages/ThankYou";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ac-repair-service" element={<ACRepair />} />
          <Route path="/geyser-repair-service" element={<GeyserRepair />} />
          <Route path="/refrigerator-repair-service" element={<RefrigeratorRepair />} />
          <Route path="/washing-machine-repair-service" element={<WashingMachineRepair />} />
          <Route path="/water-purifier-repair-service" element={<WaterPurifierRepair />} />
          <Route path="/other-appliances" element={<OtherAppliances />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
        <Footer />
        <StickyButtons />
      </BrowserRouter>
    </div>
  );
}

export default App;
