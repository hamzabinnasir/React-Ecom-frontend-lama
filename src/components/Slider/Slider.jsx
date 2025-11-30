import "./slider.css"
import React, { useState } from "react"
import { slideData } from "../../assets/data.js"
import ArrowRightOutlinedIcon from '@mui/icons-material/ArrowRightOutlined';
import ArrowLeftOutlinedIcon from '@mui/icons-material/ArrowLeftOutlined';
export default function Slider() {
    const [slide, setSlide] = useState(0);
    const handleSlide = (direction) => {
        if (direction === "left") {
            setSlide(slide > 0 ? slide - 1 : slideData.length - 1)
        } else {
            setSlide(slide < slideData.length - 1 ? slide + 1 : 0)
        }
    }
    return (
        <>
            <div className="sliderSection">
                <div className="slideBtnContainer" >
                    <div className="slideBtn" onClick={() => handleSlide("left")}>
                        <ArrowLeftOutlinedIcon />
                    </div>
                    <div className="slideBtn" onClick={() => handleSlide("right")}>
                        <ArrowRightOutlinedIcon />
                    </div>
                </div>
                <div className="sliderContainer" style={{transform:`translateX(-${slide*100}%)`}}>
                    {/* Slide */}
                    {
                        slideData.map((slide, index) =>
                            <div key={index} className="slide" style={{ backgroundColor: `#${slide.bg}` }}>
                                <div className="sliderLeft">
                                    <img src={slide.img} alt="no img" />
                                </div>
                                <div className="sliderRight">
                                    <h1>{slide.title}</h1>
                                    <p>{slide.desc}</p>
                                    <button id="shopBtn">
                                        shop now
                                    </button>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </>
    )
}