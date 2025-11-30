import "./register.css"
import React from "react"
export default function Register() {
    return (
        <>
            <div className="registerSection">
                <form className="registerForm">
                    <h2>Create an account</h2>
                    <div className="inputFieldContainer">
                        <div className="registerLeft">
                            <input type="text" placeholder="name" />
                            <input type="text" placeholder="username" />
                            <input type="password" placeholder="password" />
                        </div>
                        <div className="registerRight">
                            <input type="text" placeholder="last name" />
                            <input type="email" placeholder="email" />
                            <input type="epassword" placeholder="confirm password" />
                        </div>
                    </div>
                    <p className="formPara">By creating an account. I consent to the processing of my personal data in accordance with the <br /> <span className="bold">privacy policy</span></p>
                    <button className="formBtn" id="registerBtn">Create</button>
                </form>
            </div>
        </>
    )
}