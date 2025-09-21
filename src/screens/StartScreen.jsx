import { Link } from 'react-router';
import './App.css'

function StartScreen() {
  return (
    <>
        <h1>Welcome to the flash cards app</h1>
        <Link to={"/login"}>Login</Link>
        <Link to={"/signup"}>Sign Up</Link>
    </>
  )
}

export default StartScreen
