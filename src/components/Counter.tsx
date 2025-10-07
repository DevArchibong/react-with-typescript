import React, { Component } from 'react';

// 1️⃣ Define Props (empty in this case)
interface CounterProps {}

// 2️⃣ Define State interface
interface CounterState {
  count: number; // state contains count as a number
}

// 3️⃣ Extend Component with Props and State
class Counter extends Component<CounterProps, CounterState> {
  // 4️⃣ Initialize state with correct type
  state: CounterState = {
    count: 0,
  };

  // 5️⃣ Arrow function automatically binds 'this' and retains type safety
  increment = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  // 6️⃣ Render as normal with JSX
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
