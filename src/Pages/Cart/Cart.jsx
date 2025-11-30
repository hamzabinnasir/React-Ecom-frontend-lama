import "./cart.css"
import React from "react"
import Navbar from "../../components/Navbar/Navbar"
import Annoucemnet from "../../components/Annoucement/Annoucement"
import Footer from "../../components/Footer/Footer"
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import RemoveOutlinedIcon from '@mui/icons-material/RemoveOutlined';
export default function Cart() {
    return (
        <>
            <Navbar />
            <Annoucemnet />
            <div className="cartSection">
                <h1>Your Bag</h1>
                <div className="cartFields">
                    <button id="continueShopping">Continue Shopping</button>
                    <div className="bagAndWishList">
                        <p>Shopping Bag (2)</p>
                        <p>Your WishList Bag (0)</p>
                    </div>
                    <button class="checkOutBtn">CheckOut Now</button>
                </div>
                <div className="cartParent">
                    {/* Cart Container */}
                    <div className="cartContainer">
                        {/* Cart */}
                        <div className="cartData">
                            <img src="https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1614188818-TD1MTHU_SHOE_ANGLE_GLOBAL_MENS_TREE_DASHERS_THUNDER_b01b1013-cd8d-48e7-bed9-52db26515dc4.png?crop=1xw:1.00xh;center,top&resize=480%3A%2A" alt="no img" />
                            <div className="cartDataContext">
                                <p className="cartProductName cartPara"><span className="cartBold">Product:</span> Jessie Thunder Shoes</p>
                                <p className="cartProductId cartPara"><span>ID:</span> 93813718293</p>
                                <div className="cartColor" style={{ backgroundColor: "black" }}></div>
                                <p className="cartPara"><span>Size:</span>37.5</p>
                            </div>

                            <div className="cartQuantityAndPriceDiv">
                                <div className="quantityDiv">
                                    <button>
                                        <AddOutlinedIcon className="quantityBtn" />
                                    </button>
                                    <span className="quantity">2</span>
                                    <button>
                                        <RemoveOutlinedIcon className="quantityBtn" />
                                    </button>
                                </div>

                                <div className="cartPriceDiv">
                                    <p>$ 30</p>
                                </div>
                            </div>
                        </div>
                        {/* Cart */}
                        <div className="cartData">
                            <img src="https://i.pinimg.com/originals/2d/af/f8/2daff8e0823e51dd752704a47d5b795c.png" alt="no img" />
                            <div className="cartDataContext">
                                <p className="cartProductName cartPara"><span className="cartBold">Product:</span> Jessie Thunder Shoes</p>
                                <p className="cartProductId cartPara"><span>ID:</span> 93813718293</p>
                                <div className="cartColor" style={{ backgroundColor: "gray" }}></div>
                                <p className="cartPara"><span>Size:</span>M</p>
                            </div>

                            <div className="cartQuantityAndPriceDiv">
                                <div className="quantityDiv">
                                    <button>
                                        <AddOutlinedIcon className="quantityBtn" />
                                    </button>
                                    <span className="quantity">1</span>
                                    <button>
                                        <RemoveOutlinedIcon className="quantityBtn" />
                                    </button>
                                </div>

                                <div className="cartPriceDiv">
                                    <p>$ 20</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="summaryContainer">
                        <h2>Order Summary</h2>
                        <div className="summaryDetails">
                            <div className="summaryDiv">
                                <p>Subtotal</p>
                                <p>$80</p>
                            </div>
                            <div className="summaryDiv">
                                <p>Estimated Shipping</p>
                                <p>$5.90</p>
                            </div>
                            <div className="summaryDiv">
                                <p>Shipping Discount</p>
                                <p>$ -5.90</p>
                            </div>
                            <div className="totalDiv">
                                <p>Total</p>
                                <p>$-5.90</p>
                            </div>
                        </div>
                        <button class="checkOutBtn">Checkout Now</button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}