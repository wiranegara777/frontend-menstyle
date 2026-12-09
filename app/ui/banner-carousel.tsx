"use client"

import { Box, Button, Grid, Paper, Stack, Typography, useMediaQuery, useTheme } from "@mui/material"
import Slider from "@ant-design/react-slick";
import Image from "next/image";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRouter } from "next/navigation";

export default function BannerCarousel({reverse=false}) {
    const router = useRouter()
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoPlay: true,
        autoPlaySpeed: 3000,
        cssEase: "linear",
        pauseOnHover: false,
        pauseOnFocus: false,
    }

    let bannerData = [{
        title: 'PREMIUM ITEMS',
        description: 'Unlock Your Style now with our Premium collection.',
        image: '/banner/banner-1.jpg'
    },{
        title: 'AESTHETIC LOOK',
        description: 'Shop our products with ease.',
        image: '/banner/banner-2.jpg'
    },{
        title: 'CURATED LOCALLY',
        description: 'Locally Curated products to support local business',
        image: '/banner/banner-3.jpg'
    }]

    if (reverse) bannerData = bannerData.reverse()

    const handleClick = () => { 
        router.push('/products')
     }

    const BannerText = ({ banner, reverse=false }) => (
      <Grid 
        container
        size={{xs:12, md:4}} 
        sx={{ 
          justifyContent: 'center',
          alignItems: 'center' 
        }}
      >
        <Grid>
          <Typography 
            sx={{
              textAlign: 'center',
              pt:3,
              fontWeight: 'medium', 
              fontSize: { xs: '1rem', md:'2rem' }}}
          >
            {banner.title}
          </Typography>
          <Typography 
            sx={{
              fontSize: { xs: '0.8rem', md:'1rem' },
              textAlign: 'center'
            }}
          >
            {banner.description}
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Button
                onClick={ handleClick } 
                color="primary" 
                variant="contained" 
                sx={{mt:2}}
                size={ isMobile ? 'small' : 'medium' }
            >
                Shop Now
            </Button>
          </Box>
        </Grid>
      </Grid>
    )

    const BannerImage = ({ banner }) => (
      <Grid 
        size={{ xs:12, md:8 }}
      >
        <Image 
            src={banner.image}
            alt="banner picture"
            width={1600}
            height={900}
            style={{ width: '100%', height: 'auto' }}
        />
      </Grid>
    )

    return (
      <Paper 
        sx={{
          mt: 2,
          borderRadius: 2,
          overflow: 'hidden', // clip Slick's overflow at the Paper boundary
          width: '100%',
          maxWidth: '100%',
          pb: 4, // ← space for dots
        }}
      >
        <Slider {...settings}>
          {
            bannerData.map((banner, index)=> (
              <div key={index}> 
                <Grid 
                  container 
                  sx={{ width: '100%', mb: 1 }}
                >
                  {
                    isMobile ? (
                      <>
                        <BannerImage banner={banner} />
                        <BannerText banner={banner} />
                      </>
                    ) : (
                      <>
                        <BannerText banner={banner} />
                        <BannerImage banner={banner} />
                      </>
                    )
                  }
                </Grid>
              </div>
            ))
          }
        </Slider>
      </Paper>
    )
}