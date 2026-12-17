import './App.css'
import { useState } from 'react'

function App() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')

  const [submittedData, setSubmittedData] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmittedData({ 
      username, 
      email 
    })
  }

  return (
    <main>
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Enter your username:</label>
        <input
          required
          type="text"
          id="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <label htmlFor="email">Enter your email:</label>
        <input
          required
          type="email"
          id="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <button type="submit">Submit</button>
        <button type="reset" onClick={() => {
          setUsername('')
          setEmail('')
          setSubmittedData(null)
        }}>
          Reset
        </button>
      </form>

      {submittedData && (
        <h2>Welcome, {submittedData.username}! Your email is {submittedData.email}.</h2>
      )}
    </main>
  )
}

export default App