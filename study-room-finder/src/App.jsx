import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import SearchPage from "./components/SearchPage";
import RoomPage from "./components/RoomPage";

import {
  Text,
  HStack,
  IconButton,
  Button,
  ButtonGroup,
} from "@chakra-ui/react";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/rooms/:id" element={<RoomPage />} />
    </Routes>
  );
}

export default App;
