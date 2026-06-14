import { useState } from 'react'
import LandPage from './landpage.jsx'
import Login from './login.jsx'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (isLoggedIn) {
    return <LandPage onLogout={() => setIsLoggedIn(false)} />
  }

  return <Login onLoginSuccess={() => setIsLoggedIn(true)} />
}

export default App
