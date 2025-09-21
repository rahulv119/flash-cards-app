import "./App.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./screens/LoginPage";
import SignUpPage from "./screens/SignUpPage";
import {createContext,useContext,useState } from "react";
import StartScreen from "./screens/StartScreen";

const context = createContext<{loggedIn,user,cards,setLoggedIn,setUser,setCards}>({
  loggedIn: false,
  user: null,
  cards: [],
  setLoggedIn: () => {},
  setUser: () => {},
  setCards: () => {},
});

export const usecontext=() => useContext(context)


const router = createBrowserRouter([
  {
    path: "/",
    element: <StartScreen/>
  },
  {
    path: "login",
    element: <LoginPage />
  },
  {
    path: "signup",
    element: <SignUpPage />
  },
]);

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    if (user?.id) {
      fetchUserCards(user.id).then(setCards);
    } else {
      setCards([]);
    }
  }, [user]);

  return <context.Provider value={{loggedIn, user, cards,  setLoggedIn, setUser, setCards}}>
    <RouterProvider router={router} />
    </context.Provider>
}

export default App