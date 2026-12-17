
import './App.css'
import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(prevCount => prevCount + 1)
  }

  function decrement() {
   setCount(prevCount => Math.max(0, prevCount - 1))
  }

  function reset() {
    setCount(0)
  }

  return (
    <main>
      <p>Count: {count}</p>
      
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </main>
  )
}

export default App
