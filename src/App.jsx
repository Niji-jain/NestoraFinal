import React, { useState, useEffect } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

// Components

import Navbar from "./Components/Navbar/Navbar";

import HeroSection from "./Components/HeroSection/HeroSection";
import Stats from "./Components/Stats/Stats";
import Features from "./Components/Features/Features";
import RoomCategories from "./Components/RoomCategories/RoomCategories";

import CTASection from "./Components/CTAsection/CTAsection";
import Footer from "./Components/Footer/Footer";

import Premiumpage from "./Components/Premium Page/Premiumpage";

import Gallery from "./Components/Gallery/Gallery";
import Preferences from "./Components/Preferences/Preferences";

import RoomDesigner from "./Components/RoomDesigner/RoomDesigner";
import RoomSetup from "./Components/RoomSetup/RoomSetup";

import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Explore from "./Components/Explore/Explore";


// Authentication

import Login from "./Components/Auth/Login";
import Signup from "./Components/Auth/Signup";
import ProtectedRoute from "./Components/Auth/ProtectedRoute";

import { AuthProvider, useAuth } from "./AuthContext";

// Context

import { PreferencesProvider } from "./PreferencesContext";


// HOME PAGE

function HomePage() {
  return (
    <>
      <HeroSection />

      <Stats />

      <Features />

      <RoomCategories />

      <CTASection />
    </>
  );
}


// APP LAYOUT

function AppLayout() {

  const location = useLocation();

  // Authentication context
 const { currentUser, upgradePremium } = useAuth();
 
  // Premium popup state
  const [showPremium, setShowPremium] = useState(false);

  // Authentication pages
  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  // Room Designer page
  const isDesignerPage =
    location.pathname === "/room-designer";


  // AUTOMATIC PREMIUM POPUP

 
useEffect(() => {

  // Check whether user is logged in
  if (!currentUser) {
    setShowPremium(false);
    return;
  }

  // Only show popup on homepage
  if (location.pathname !== "/") {
    setShowPremium(false);
    return;
  }

  // Don't show popup to Premium users
  if (currentUser.isPremium) {
    setShowPremium(false);
    return;
  }

  // Check whether popup was already shown
  const popupShown = sessionStorage.getItem(
    `premiumPopupShown_${currentUser.id}`
  );

  if (popupShown) {
    return;
  }

  // Show popup after 5 seconds
  const timer = setTimeout(() => {

    setShowPremium(true);

    sessionStorage.setItem(
      `premiumPopupShown_${currentUser.id}`,
      "true"
    );

  }, 5000);

  return () => clearTimeout(timer);

}, [location.pathname, currentUser]);
    


  // CLOSE PREMIUM POPUP

  const closePremium = () => {
    setShowPremium(false);
  };


  // UPGRADE TO PREMIUM

  const handleUpgrade = () => {

    upgradePremium();

    setShowPremium(false);

    alert("🎉 Welcome to Nestora Premium!");

  };


  // PROTECTED ROUTES

  const protect = (page) => (
    <ProtectedRoute>{page}</ProtectedRoute>
  );


  return (
    <>

      {/* NAVBAR */}

      {!isDesignerPage && !isAuthPage && <Navbar />}


      {/* PAGE ROUTES */}

      <Routes>

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />


        {/* HOME */}

        <Route
          path="/"
          element={protect(<HomePage />)}
        />


        {/* GALLERY */}

        <Route
          path="/gallery"
          element={protect(<Gallery />)}
        />


        {/* PREFERENCES */}

        <Route
          path="/preferences"
          element={protect(<Preferences />)}
        />


        {/* ROOM DESIGNER */}

        <Route
          path="/room-designer"
          element={protect(<RoomDesigner />)}
        />
  


        {/* ROOM SETUP */}

        <Route
          path="/room-setup"
          element={protect(<RoomSetup />)}
        />


        {/* ABOUT */}

        <Route
          path="/about"
          element={protect(<About />)}
        />


        {/* CONTACT */}

        <Route
          path="/contact"
          element={protect(<Contact />)}
        />


        {/* FEATURES */}

        <Route
          path="/features"
          element={protect(<Features />)}
        />


        {/* EXPLORE */}

        <Route
          path="/explore/:roomName"
          element={protect(<Explore />)}
        />

      </Routes>


      {/* FOOTER */}

      {!isDesignerPage && !isAuthPage && <Footer />}


      {/* PREMIUM POPUP */}

      <Premiumpage
  isVisible={showPremium}
  onClose={closePremium}
  onUpgrade={handleUpgrade}
/>

    </>
  );
}


// MAIN APP

function App() {

  return (

    <AuthProvider>

      <PreferencesProvider>

        <Router>

          <AppLayout />

        </Router>

      </PreferencesProvider>

    </AuthProvider>

  );

}

export default App;