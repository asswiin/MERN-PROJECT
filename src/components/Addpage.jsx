import { TextField } from '@mui/material'
import React from 'react'

const Addpage = () => {
  return (
    <div>
          <TextField id='name' label="Name" variant='outlined' /><br /><br />
          <TextField id='age' label="Age" variant='outlined' /><br /><br />
          <TextField id='place' label="Place" variant='outlined' /><br /><br />
          <TextField id='num' label="Number" variant='outlined' /><br /><br />
    </div>
  )
}

export default Addpage
