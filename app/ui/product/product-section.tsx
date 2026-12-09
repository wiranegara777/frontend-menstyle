'use client'

import { Box, Grid, Paper, Typography } from "@mui/material"
import ProductCard from "./product-card";
import Link from "next/link";

export default function ProductSection({
  products,
  title='BEST DEAL'
}) {
    return (
      <Box>
        <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
          <Typography 
            variant="h6" 
            color="secondary" 
            sx={{ fontWeight:'medium', m:3 }}
          >
            { title }
          </Typography>
          <Typography
            component={Link} 
            href='/products'
            variant="body1" 
            color="primary" 
            sx={{ 
              cursor: 'pointer',
              textDecoration: 'none',
              color: 'primary',
              fontWeight:'medium', 
              m:3 
            }}
          >
            See All
          </Typography>
        </Box>
      
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            p:2
          }}
        >
          {  
            products.map((product, index)=>(
                <ProductCard  
                  key={index}
                  product={product}
                />
            ))
          }
        </Box>
      </Box>
    )
}