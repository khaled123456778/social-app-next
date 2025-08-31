import { Box, Button, Typography } from '@mui/material'
import React from 'react'
// import Button from '@mui/joy/Button';


export default function about() {
  return <>
  <Box>
    <Typography component={"h1"} variant='h3' sx={{background:"gold", border:"dashed 5px gray", display:"inline" }}>my div</Typography>
    
  </Box>
  <Typography sx={{border:'black solid 10px'   ,background:"red"}} component={"h3"} variant='h1'>
    hello about
  </Typography>

  <Button>Button</Button>

  </>
    
  
}
