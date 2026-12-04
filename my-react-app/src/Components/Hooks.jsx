import {useRef, useEffect}from 'react'

function Hooks() {
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.value = "Hello, World!";
    }, []);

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
