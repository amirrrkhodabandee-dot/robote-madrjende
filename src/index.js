import React from "react";
import ReactDOM from "react-dom/client";
import "tachyons";
import "./index.css";
import { robots } from "./robots";
// import Cardlist from './Cardlist'
import Cardlist from "./Components/Cardlist";
// import Cardlist from "../Components/Cardlist";
import App from "./Containers/App";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);
