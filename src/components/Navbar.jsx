import React from 'react'
import { AppBar,Button,Toolbar } from '@mui/material'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div>
          <AppBar>
              <Toolbar>
                  <h3>Employee</h3>&nbsp;&nbsp;
                  <Link to={'/'}>
                      <Button variant='contained'>Home</Button>
                  </Link>&nbsp;&nbsp;
                <Link to={'/add'}>
                      <Button variant='contained'>Add</Button>
                  </Link>&nbsp;&nbsp;
                  <Link to={'/view'}>
                      <Button variant='contained'>View</Button>
                  </Link>&nbsp;&nbsp;
              </Toolbar>
          </AppBar>
          <br></br><br></br><br></br><br></br>
    </div>
  )
}

export default Navbar
