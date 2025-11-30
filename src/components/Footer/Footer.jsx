import "./footer.css"
import React from "react"
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import PinterestIcon from '@mui/icons-material/Pinterest';
import RoomIcon from '@mui/icons-material/Room';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
export default function Footer() {
    return (
        <>
            <div id="footer">
                <div className="footerCol footerCol1">
                    <h1>Hamza.</h1>
                    <p>There are many variations of passages of Lorem Ipsum available but the majoruty have suffered alteration in some form, by injected humour, or randomized words which don't look even slightly believable.</p>
                    <div className="footerIconsDiv">
                        <div className="footerCirlceIcon footerCirlceIcon1">
                            <FacebookIcon className="icon footerIcon" />
                        </div>
                        <div className="footerCirlceIcon footerCirlceIcon2">
                            <InstagramIcon className="icon footerIcon" />
                        </div>
                        <div className="footerCirlceIcon footerCirlceIcon3">
                            <TwitterIcon className="icon footerIcon" />
                        </div>
                        <div className="footerCirlceIcon footerCirlceIcon4">
                            <PinterestIcon className="icon footerIcon" />
                        </div>
                    </div>
                </div>

                <div className="footerCol2 footerCol2">
                    <h2>Useful Links</h2>
                    <div className="footerListContainer">
                        <ul className="linksContainer">
                            <li>Home</li>
                            <li>Man Fashion</li>
                            <li>Accessories</li>
                            <li>Order Tracking</li>
                            <li>WishList</li>
                        </ul>
                        <ul className="linksContainer">
                            <li>Cart</li>
                            <li>Women Fashion</li>
                            <li>My Account</li>
                            <li>WishList</li>
                            <li>Terms</li>
                        </ul>
                    </div>
                </div>
                <div className="footerCol footerCol3">
                    <h2>Contact</h2>
                    <ul className="footerListContainer2">
                        <li>
                            <RoomIcon />
                            <p>622 Dixie Path , South Tobinchester 98336</p>
                        </li>
                        <li>
                            <LocalPhoneIcon />
                            <p>+1 234 56 78</p>
                        </li>
                        <li>
                            <EmailOutlinedIcon />
                            <p>contact@hamza.dev</p>
                        </li>
                        <div className="footerImagesContainer">
                            <img src="https://i.ibb.co/Qfvn4z6/payment.png" alt="no img" />
                        </div>
                    </ul>
                </div>
            </div>
        </>
    )
}