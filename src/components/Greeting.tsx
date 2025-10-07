import React from 'react';

// 1️⃣ Define the props type
interface GreetingProps {
  name: string; // the name prop must be a string
}

// 2️⃣ Use React.FC with the props type
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // 3️⃣ Return JSX as usual
  return <div>Hello, {name}!</div>;
};

export default Greeting;
