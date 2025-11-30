import "./product.css"
import React from "react"
import { Link } from "react-router-dom";
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
export default function Product({ data }) {
    return (
        <>
            <Link className="link" to={`/product/${123}`}>
                <div className="singleProduct">
                    <img src={data.img} alt="no img" />
                    <div className="hoverProduct">
                        <div className="iconsDiv">
                            <div className="productIconDiv">
                                <ShoppingCartOutlinedIcon className="productIcon" />
                            </div>
                            <div className="productIconDiv">
                                <SearchOutlinedIcon className="productIcon" />
                            </div>
                            <div className="productIconDiv">
                                <FavoriteBorderOutlinedIcon className="productIcon" />

                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </>
    )
}