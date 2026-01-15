import React, { useEffect } from "react";
import Navbar from "../widgets/Navbar";

/**
 * PageWrapper Component
 * Handles the consistent layout, Navbar inclusion, and entry animations.
 */
const PageWrapper = ({ children, title = "Panda's  Stay" }) => {
  // Top 1% UX: Automatically update the Browser Tab Title when switching pages
  useEffect(() => {
    document.title = `${title} | Premium Hotel Booking`;
    // Scroll to top on page change
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="app-container">
      {/* 1. Shared Navigation */}
      <Navbar />

      {/* 2. Main Content Area 
                'main-content' handles the 80px offset for the sticky navbar.
                'fade-in-up' triggers the CSS animation from your Variables.css.
            */}
      <main className="main-content fade-in-up">{children}</main>

      {/* Note: The Footer is placed in App.js to ensure it's always at the bottom, 
               regardless of page-specific wrapper logic. 
            */}
    </div>
  );
};

export default PageWrapper;
