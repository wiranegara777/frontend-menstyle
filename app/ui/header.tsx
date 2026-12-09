'use client'

import { AccountCircle, Logout, PersonAdd, SearchOutlined, ShoppingBagOutlined } from "@mui/icons-material"
import { Grid, Stack, Box, Typography, TextField, Paper, Tooltip, IconButton, MenuItem, Menu, Badge } from "@mui/material"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useAuth } from "@/app/providers/auth-provider"
import Link from "next/link"
import { useCart } from "@/app/providers/cart-provider"

export default function Header() {
    const [query, setQuery] = useState('')
    const router = useRouter()
    const { customer, logout } = useAuth()
    const { count } = useCart()
    
    const handleSearch = (event: React.FormEvent) => {
      if (query.trim()){
        // navigates to /products?q=query
        router.push(`/products?name=${encodeURIComponent(query)}`)
      }
    }

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClickAccount = (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const handleCloseAccount = () => {
      setAnchorEl(null);
    };

    const handleClickLogin = () => {
      router.push('/login')
    }

    const handleClickRegister = () => {
      router.push('/register')
    }

    const handleClickLogout = () => {
      logout()
    }

    const handleClickCart = () => {
      router.push('/cart')
    }

    return (
        <>
        {/* desktop header */}
        <Grid 
          component={Paper} 
          container 
          spacing={2} 
          sx={{ 
            px: 5, 
            alignItems: 'center', 
            display: { xs: 'none', md: 'flex' } 
          }}
        >
          <Grid size={3}>
            <Typography 
              component={Link}
              href="/"
              variant="h5" 
              sx={{
                color: 'inherit',
                textDecoration: 'none',
                cursor: 'pointer',
                fontWeight: "light", 
                letterSpacing: 10
              }}
            >
              MENSTYLE
            </Typography>
          </Grid>
          <Grid size={6}>
              <Box sx={{ display: 'flex', alignItems: "center", p: 2 }}>
                  <SearchOutlined sx={{ mr:1 }} />
                  <TextField
                      sx={{ flex: 1 }}
                      variant="outlined"
                      label="Search Product"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      size="small"
                      onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSearch(e)
                          }
                      }}
                  />
              </Box> 
          </Grid>
          <Grid container spacing={2} size={3} sx={{ justifyContent: "flex-end" }}>
              <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
                { customer && <Typography variant="body2">Hi {customer?.name}</Typography> }

                <Tooltip title="Cart">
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
                      <ShoppingBagOutlined 
                      sx={{
                        width: 32,
                        height: 32
                      }}
                      />
                      </Badge>
                  </IconButton>
                </Tooltip>

                <Tooltip title="Account settings">
                  <IconButton
                    color="primary"
                    onClick={handleClickAccount}
                    size="small"
                    sx={{ ml: 1 }}
                    aria-controls={open ? 'account-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? 'true' : undefined}
                  >
                    <AccountCircle 
                      sx={{
                        width: 32,
                        height: 32
                      }} 
                    />
                  </IconButton>
                </Tooltip>
              </Box>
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

      {/* mobile header */}
      <Stack component={Paper} sx={{ display: { xs: 'flex', md: 'none' } }}>
          <Typography 
            component={Link}
            href='/'
            variant="h5" 
            sx={{
              textDecoration: 'none',
              color: 'inherit',
              cursor: 'pointer',
              textAlign: 'center', 
              fontWeight: "light", 
              letterSpacing: 10, 
              pt: 2 
              }}
          >
            MENSTYLE
          </Typography> 
      
          <Box sx={{ display: 'flex', alignItems: "center", px: 3, py: 2 }}>
              <SearchOutlined color='action' sx={{ mr:1 }} />
              <TextField
                  sx={{ flex: 1 }}
                  variant="outlined"
                  label="Search Product"
                  size="small"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSearch(e)
                      }
                  }}
              />
          </Box>  
        </Stack>
      </>
    )
}