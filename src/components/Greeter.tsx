import exp from "constants";
import React, { JSX } from "react";

interface GreeterProps {
  person: string;
}

function Greeter({person}: GreeterProps): JSX.Element {
  return <h1>Hello, {person}! Welcome to the shopping app!</h1>;
}


export default Greeter;