import { TableCell, TableContainer, TableHead, TableRow ,Table} from '@mui/material'
import React from 'react'

const Viewpage = () => {
  return (
    <div>
          <TableContainer>
              <Table border="2px">
                  <TableHead>
                      <TableRow>
                          <TableCell>Name</TableCell>
                          <TableCell>Age</TableCell>
                          <TableCell>place</TableCell>
                          <TableCell>Number</TableCell>
                      </TableRow>
                  </TableHead>
              </Table>
      </TableContainer>
    </div>
  )
}

export default Viewpage
