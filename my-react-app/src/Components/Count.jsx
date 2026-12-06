import React, { useState,useReducer } from 'react'
const initialCount={
    count:0
}

function reducer(state, action ){
 if (action.type==='increment'){
    return {count:state.count+1}
 }

 if (action.type==='decrement'){
    return {count:state.count-1}
  }

  if (action.type==='reset'){
    return {count:0}
  }

  return state;

}
function Count({ mode, color }) {
    const [count, setCount] = useState(0)
    const [state, dispatch] = useReducer(reducer, initialCount)

    const increment = () => {
        setCount((prevCount) => prevCount + 1)
    }

    return (
        <div className="p-4" style={{ backgroundColor: color }}>
            <div>{count}</div>
            <div>{state.count}</div>
            <button
                onClick={() => dispatch({ type: 'increment' })}     >
                    increment       
            </button>
             <button
                onClick={() => dispatch({ type: 'decrement' })}     >
                   Decrement      
            </button>
             <button
                onClick={() => dispatch({ type: 'reset' })}     >
                  reset    
            </button>

              <button  onClick={increment}
                className="mb-2 cursor-pointer rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
            >
                Increment
            </button>

            <button
                onClick={mode}
                className="mb-2 cursor-pointer rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
            >
                Mode
            </button>
        </div>
    )
}

export default Count
