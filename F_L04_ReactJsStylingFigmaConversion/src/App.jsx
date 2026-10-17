import { useState } from "react";
import Login from "./components/Login/Login";
import SignUp from "./components/SignUp/SignUp";

export default function App() {
    const [screen, setScreen] = useState("login");

    return screen === "login" ? (
        <Login onShowSignUp={() => setScreen("signup")} />
    ) : (
        <SignUp onShowLogin={() => setScreen("login")} />
    );
}
