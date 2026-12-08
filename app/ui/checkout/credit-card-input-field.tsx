'use client'

import { Box, Paper, TextField, Typography } from "@mui/material";

export default function CreditCardInputField({
  register,
  formErrors
}) {

  // validate expire date card
  function isValidExpiry(value) {
    const match = value.match(/^(\d{2})\/(\d{2})$/);
    if (!match) return 'Use MM/YY format';
    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) return 'Invalid month';
    const expiryDate = new Date(year, month, 0); // last day of that month
    if (expiryDate < new Date()) return 'Card is expired';
    return true;
  }

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography 
        sx={{ fontWeight: 'bold' }}
        variant="subtitle1" gutterBottom>
        CARD DETAILS
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField 
          fullWidth 
          label="Card Number" 
          placeholder="4242 4242 4242 4242"
          inputProps={{ inputMode: 'numeric' }}
          {...register("card_number", {
            required: "Card number is required",
            setValueAs: (v) => v.replace(/\D/g, ''),
            pattern: {
              value: /^\d{13,19}$/,
              message: "Must be 13–19 digits",
            }
          })}
          error={!!formErrors.card_number}
          helperText={formErrors.card_number?.message}
        />
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField 
            flex={1}
            label="Expiry (MM/YY)"
            placeholder="12/28"
            inputProps={{ inputMode: 'numeric', maxLength: 5 }}
            {...register("card_expiry", {
              required: "Expiry is required",
              validate: isValidExpiry,
            })}
            error={!!formErrors?.card_expiry}
            helperText={formErrors.card_expiry?.message}
          />
          <TextField 
            flex={1}
            label="CVV" 
            type="password"
            inputProps={{ inputMode: 'numeric', maxLength: 4 }}
            {...register("card_cvv", {
              required: "CVV is required",
              pattern: {
                value: /^\d{3,4}$/,
                message: "Must be 3 or 4 digits",
              },
            })}
            error={!!formErrors.card_cvv}
            helperText={formErrors.card_cvv?.message}
          />
        </Box>
      </Box>
    </Paper>
  )
}