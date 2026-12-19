import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Blank from "./Blank.jsx";

// A blank slate. Ideas get tried here: put one behind its own path, keep it
// light, and throw it away when it has told you what you needed to know.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Blank />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
