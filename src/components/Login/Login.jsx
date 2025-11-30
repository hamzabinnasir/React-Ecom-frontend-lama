import "./login.css"
import { Link } from "react-router-dom"
import React from "react"
export default function login() {
    return (
        <>
            <div className="loginSection">
                <form className="loginForm">
                    <h2>Create an account</h2>
                    <div className="inputFieldContainer">
                        <input type="text" placeholder="username" />
                        <input type="password" placeholder="password" />
                    </div>
                    <button className="formBtn" id="loginBtn">Login</button>
                    <div className="loginPara">
                        <p>do not you remember the password?</p>
                        <Link to={"/register"}>
                            <p>create a new account</p>
                        </Link>
                    </div>
                </form>
            </div>
        </>
    )
}