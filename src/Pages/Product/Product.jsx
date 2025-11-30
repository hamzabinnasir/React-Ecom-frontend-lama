import "./product.css"
import React from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../../components/Navbar/Navbar"
import Annoucement from "../../components/Annoucement/Annoucement"
import NewsLetter from "../../components/NewsLetter/NewsLetter"
import Footer from "../../components/Footer/Footer"
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import RemoveOutlinedIcon from '@mui/icons-material/RemoveOutlined';
export default function Product() {
    const navigate = useNavigate();
    return (
        <>
            <Navbar />
            <Annoucement />
            <div className="singleProductContainer">
                <div className="signleProductLeft">
                    <img src="https://i.ibb.co/S6qMxwr/jean.jpg" alt="no img" />
                </div>
                <div className="signleProductRight">
                    <h1>Denim Jumpsuit</h1>
                    <p className="description">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto facilis earum voluptatum ipsa distinctio consequatur fugit ad provident! Consectetur reprehenderit quas, illum earum corporis sint beatae nam sunt soluta, ratione rerum amet quis deserunt vitae? Dolore sapiente tenetur reprehenderit necessitatibus.</p>
                    <h1 className="price">$ 20</h1>

                    <div className="colorAndSizeDiv">
                        <div className="colorDiv">
                            <p className="colorPara">Color</p>
                            <div className="circle circle1"></div>
                            <div className="circle circle2"></div>
                            <div className="circle circle3"></div>
                        </div>
                        <div className="sizeDiv">
                            <p>Size</p>
                            <select className="sizeSelect">
                                <option value="xs">XS</option>
                                <option value="s">S</option>
                                <option value="m">M</option>
                                <option value="l">L</option>
                                <option value="xl">XL</option>
                            </select>
                        </div>
                    </div>

                    <div className="buttonAndQuantity">
                        <div className="quantityDiv">
                            <button>
                                <AddOutlinedIcon className="quantityBtn"/>
                            </button>
                            <span className="quantity">1</span>
                            <button>
                                <RemoveOutlinedIcon className="quantityBtn"/>
                            </button>
                        </div>
                        <button onClick={()=>navigate("/cart")} id="adToCart">Add To Cart</button>
                    </div>
                </div>
            </div>
            <NewsLetter />
            <Footer />
        </>
    )
}