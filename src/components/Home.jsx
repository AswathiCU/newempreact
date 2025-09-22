import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Home.css'

const Home = () => {

    const [rows,setRows]=useState([])
useEffect(()=>{
 axios.get('https://dummyjson.com/users').then((res)=>{
  setRows(res.data.users)
 }).catch((error)=>{
  console.log(error);
 })
},[])

  return (
    
    
    <div className='tab'>

      <h2>Employee Dashboard</h2>
   <TableContainer>
      <Table sx={{ minWidth: 650 , border:1 }} aria-label="simple table">
        <TableHead>
          <TableRow >
            <TableCell>Id</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">Email</TableCell>
            </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow style={{backgroundColor:row.location=='Kochi'?'lightpink':'lightblue'}}
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 1 } }}
            >
              <TableCell component="th" scope="row">
                {row.id}
              </TableCell>
              <TableCell align="right">{row.username}</TableCell>
              <TableCell align="right">{row.email}</TableCell>
                </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </div>
  )
}

export default Home