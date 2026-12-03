'use client'

import { AccountCircle, FavoriteBorderOutlined, HomeOutlined, Logout, PersonAdd, PersonOutlined, ShoppingBagOutlined } from "@mui/icons-material"
import { Badge, Box, Grid, IconButton, Menu, MenuItem, Paper, Stack, Typography } from "@mui/material"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useAuth } from "@/app/providers/auth-provider"
import { useCart } from "@/app/providers/cart-provider"

export default function Footer() {
  const router = useRouter()
  const { customer, logout } = useAuth()
  const { count } = useCart()

  const handleClickHome = () => {
    router.push('/')
  }

  const handleClickCart = () => {
    router.push('/cart')
  }

  const handleClickLogin = () => {
      router.push('/login')
    }

    const handleClickRegister = () => {
      router.push('/register')
    }

    const handleClickLogout = () => {
      logout()
    }

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClickAccount = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseAccount = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Box sx={{mt:4, bgcolor: '#979797', py: 10}}>
        <Stack sx={{ textAlign:'center'}}>
          <Typography> Lorem ipsum dolor, sit amet consectetur adipisicing elit </Typography>
          <Typography> Incidunt consequuntur amet culpa cum itaque neque. </Typography>   
        </Stack>
        

        <Box sx={{ gap: 5, mt:6, display: 'flex', justifyContent:'center', alignItems: 'center' }}>
          <Typography>About</Typography>
          <Typography>Careers</Typography>
          <Typography>History</Typography>
          <Typography>Blog</Typography>
        </Box>
      </Box>

      {/* mobile Footer */}
      <Grid 
        component={Paper}
        container 
        sx={{
            height: '64px', 
            position: 'fixed', 
            bottom: 0, 
            left:0, 
            width: '100%',  
            display: { alignItems: 'center', xs: 'flex', md: 'none' } 
            }}
      >
          <Grid container size={4} sx={{ justifyContent: 'center', alignItems: 'center' }}>
            <IconButton
              color="primary"
              onClick={handleClickHome}
              size="small"
              sx={{ ml: 2 }}
            >
              <HomeOutlined sx={{ height:28, width:28 }} />
          </IconButton>
          </Grid>
          <Grid container size={4} sx={{ justifyContent: 'center', alignItems: 'center' }}>
            <IconButton
              color="primary"
              onClick={handleClickCart}
              size="small"
              sx={{ ml: 2 }}
            >
              <Badge
                color="secondary" 
                badgeContent={ count } 
                showZero
              >
                <ShoppingBagOutlined sx={{ height:28, width:28 }} />
              </Badge>
            </IconButton>
          </Grid>
          <Grid container size={4} sx={{ justifyContent: 'center', alignItems: 'center' }}>
            <IconButton
              color="primary"
              onClick={handleClickAccount}
              size="small"
              sx={{ ml: 2 }}
              aria-controls={open ? 'account-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
            >
              <PersonOutlined sx={{ height:28, width:28 }} />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={open}
              onClose={handleCloseAccount}
              onClick={handleCloseAccount}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              {
                customer ? (
                  <>
                    <MenuItem onClick={handleClickLogout}>
                      <Logout fontSize="small" sx={{ mr: 1 }} />
                      Logout
                    </MenuItem>
                  </>
                ) : (
                  <>
                    <MenuItem onClick={handleClickRegister}>
                      <PersonAdd fontSize="small" sx={{ mr: 1 }} />
                      Register
                    </MenuItem>
                    <MenuItem onClick={handleClickLogin}>
                      <AccountCircle fontSize="small" sx={{ mr: 1 }} />
                      Login
                    </MenuItem>
                  </>
                )
              } 
            </Menu>
          </Grid>
      </Grid>
    </>
  )
}