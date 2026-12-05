import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  fonts: {
    heading: "Dongle",
    body: "Dongle",
  },
  fontSize: {
    body: "25px",
  },
  styles: {
    global: {
      body: { fontSize: "30px" },
      a: { color: "#5f97ff", _hover: { color: "#7d4eff" } },
    },
  },
  components: {
    Card: { baseStyle: { container: { bg: "#ddf1ff" } } },
    Container: { baseStyle: { container: { bg: "#ddf1ff" } } },
    Input: { baseStyle: { field: { fontSize: "30px" } } },
    Modal: { baseStyle: { dialog: { fontSize: "30px" } } },
    FormLabel: { baseStyle: { fontSize: "30px" } },
    Select: { baseStyle: { field: { fontSize: "20px" } } },
    NumberInput: { baseStyle: { field: { fontSize: "20px" } } },
    // Link: { baseStyle: { color: "teal", hover: { color: "blue" } } },
  },
  // selected: {
  //   bg: 'teal.500',
  //   color: 'teal.700',
  //   borderColor: 'orange.500',
  // }
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChakraProvider theme={theme}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ChakraProvider>
  </StrictMode>,
);
