'use client'

import { Box, Divider, FormControlLabel, Paper, Radio, RadioGroup, Typography } from "@mui/material";
import Image from "next/image";
import { Controller } from "react-hook-form";
import { PAYMENT_OPTIONS } from '@/app/constant/checkout-constant'

export default function PaymentMethodInputField({
  control,
  formErrors
}){
  return (
    <Paper elevation={3} sx={{ p:3, my: 4 }}>
      {/* Pyament Method — via Controller */}
      <Typography 
        variant="body1" 
        sx={{
          mb: 1,
          fontWeight: 'bold', 
          textTransform:'uppercase'
        }} 
      >
        Payment Method
      </Typography>
      <Controller
        name="payment_method"
        control={control}
        rules={{ required: 'Please select a payment method' }}
        render={({ field }) => (
          <RadioGroup value={field.value} onChange={field.onChange}>
            {PAYMENT_OPTIONS.map((opt) => (
              <FormControlLabel
                key={opt.value}
                value={opt.value}
                control={<Radio />}
                label={
                  <Box 
                    sx={{ 
                      p:1,
                      my: 0.5,
                      minWidth: 270,
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid',
                      borderRadius: 0.8,
                      borderColor: 'divider'
                    }}
                  >
                    <Image
                      src={opt.img}
                      alt={opt.label}
                      width={90}
                      height={50}
                      style={{ objectFit: 'contain', objectPosition: 'center' }}
                    />
                    <Divider 
                      sx={{mx:1}} 
                      orientation="vertical" 
                      variant="middle" 
                      flexItem
                    />
                    <Box>
                      <Typography 
                        sx={{ 
                          fontWeight: 'bold', 
                          fontSize: '1rem' 
                          }}
                        >
                        {opt.label}
                      </Typography>
                    </Box>
                    
                  </Box>
                }
              />
            ))}
          </RadioGroup>
        )}
      />
      {formErrors.payment_method && (
        <Typography color="error" variant="caption" sx={{ pl: 2 }}>
          {formErrors.payment_method?.message}
        </Typography>
      )}
    </Paper>
  )
}
