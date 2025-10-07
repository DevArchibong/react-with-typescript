import React from 'react';
// Import the two converted components
import Greeting from './components/Greeting'; // Adjust path as needed
import Counter from './components/Counter';

const App: React.FC = () => {
  // You can pass props to Greeting here
  return (
    <div>
      {/* 1️⃣ Greeting component with name prop */}
      <Greeting name="Darlington" />

      {/* 2️⃣ Counter component */}
      <Counter />
    </div>
  );
};

export default App;
 