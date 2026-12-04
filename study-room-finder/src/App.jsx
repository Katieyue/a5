import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import SearchPage from "./components/SearchPage";

import {
  Text,
  HStack,
  IconButton,
  Button,
  ButtonGroup,
  ChakraProvider,
} from "@chakra-ui/react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <ChakraProvider>
      <section id="center">
        <h1>Find a study room</h1>
        <SearchPage />
      </section>
    </ChakraProvider>
  );
}

export default App;
