import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body {
    font-family: Arial, Helvetica, sans-serif;
    padding: 20px;
  }

  input {
    margin:5px;
    padding:8px;
  }

  button {
    padding:8px;
    margin-left:5px;
  }
`;