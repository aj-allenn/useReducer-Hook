import React, { useReducer } from "react";
import "./counterReducer.css";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

function CounterReducer() {

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="counter-container" >
      <h2>useReducer – Counter</h2>
      <p className="count-display">Count: {state.count}</p>
      <div className="button-group">
      <button onClick={() => dispatch({ type: "increment" })} className="btn">
        Increment
      </button>
      <button onClick={() => dispatch({ type: "decrement" })} style={{ margin: "0 10px" }}  className="btn">
        Decrement
      </button>
      <button onClick={() => dispatch({ type: "reset" })} className="btn">
        Reset
      </button>
    </div>
    </div>
  );
}

export default CounterReducer;
