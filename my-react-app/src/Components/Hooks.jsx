import {useRef}from 'react'

function Hooks() {
    const inputRef = useRef(null);
  return (
    <div>
      <input ref={inputRef} onChange={() => {
        console.log(inputRef.current.value);
      }} /> 
     < button onClick={() => {
        inputRef.current.focus();
      }}>Focus Input</button>   
    </div>
  )
}

export default Hooks
