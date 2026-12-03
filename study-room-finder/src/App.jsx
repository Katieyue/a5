import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import { IoSearch } from "react-icons/io5";
import { CiFilter } from "react-icons/ci";

import {
  Text,
  Input,
  InputRightElement,
  InputGroup,
  HStack,
  IconButton,
  Button,
  ButtonGroup,
} from "@chakra-ui/react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <h1>Find a study room</h1>
        <HStack width="auto">
          <HStack className="searchBar">
            <InputGroup width="auto">
              <Input
                placeholder="Search..."
                size="md"
                htmlSize={20}
                width="auto"
              />
              <InputRightElement>
                <IoSearch />
              </InputRightElement>
            </InputGroup>
          </HStack>
          <Button leftIcon={<CiFilter />}>Filter</Button>
        </HStack>
      </section>
    </>
  );
}

export default App;
