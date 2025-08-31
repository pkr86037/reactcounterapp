import { useState } from 'react'
import './App.css'

function App() {
 const [count, setCount] = useState(0);

 const incrementBtn = () => {
  if (count < 500) {
    setCount(count + 1)
  }
 }

 const decrementBtn = () => {
  if (count > 0) {
    setCount(count - 1)
  }
 }

 const resetBtn = () => {
  setCount(0);
 }
  return (
    <>
    <div className="section">
      <h1>COUNTER APP</h1>
      <p>{count}</p>
      <div className="buttons">
      <button className='plus' onClick={incrementBtn}>Increment</button>
      <button className='minus' onClick={decrementBtn}>Decrement</button>
      </div>
      <br />
      <button  className="reset" onClick={resetBtn}>Reset</button>
      </div>
    </>
  )
}

export default App
