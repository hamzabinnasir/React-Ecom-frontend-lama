import "./newsletter.css"
import React from "react"
import SendIcon from '@mui/icons-material/Send';
export default function NewsLetter() {
    return (
        <>
            <div className="newsLetterContainer">
                <h1>Newsletter</h1>
                <p>Get timely updates from your favorite products</p>
                <div className="newsLetterSearchBox">
                    <input type="email" placeholder="your email" />
                    <button id="shareBtn">
                        <SendIcon className="icon"/>
                    </button>
                </div>
            </div>
        </>
    )
}