"use client"

import { Box, Paper } from "@mui/material"
import Slider from "@ant-design/react-slick";
import Image from "next/image";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRouter } from "next/navigation";

export default function ProductImageSlider({ images }) {
    const router = useRouter()

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    }

    const handleClick = () => { 
        router.push('/products')
     }

    return (
        // <Box sx={{ overflow: 'hidden', minWidth: 0 }}>

        <Paper sx={{ mt: 2 }}>
            <Slider {...settings}>
                {
                    images.map((image, index)=> (
                        <div key={index}> 
                          <Box sx={{
                            position: 'relative', 
                            height: { xs:'50vh', md: '70vh'},           
                            overflow: 'hidden',
                          }}>
                            <Image 
                                src={image.image_url}
                                alt="banner picture"
                                fill
                                style={{ objectFit: 'contain', objectPosition: 'center' }}
                            />
                          </Box>
                        </div>
                    ))
                }
            </Slider>
        </Paper>
    )
}