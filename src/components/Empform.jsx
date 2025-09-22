import React, { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material';
import './Empform.css'

const Empform = () => {

    const [user,setUser]=useState();
    const inputHandler=(e)=>{
        setUser({...user,[e.target.name]:e.target.value})
        console.log(user);
        
    }
     const addHandler=()=>{
        console.log(user);
        
    }

  return (
    <div className='emp'>
        <Box>
        <Typography variant='h5'>Employee Form</Typography>
        <br />
        <div>
        <TextField fullWidth label="Name" name="name" onChange={inputHandler}></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Designation" name="designation" onChange={inputHandler}></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Location" name="location"  onChange={inputHandler}></TextField>
        </div><br />
        <div>
        <TextField fullWidth label="Salary" name="salary" type='number' onChange={inputHandler}></TextField>
        </div><br />
        <Button fullWidth variant='contained' onClick={addHandler}>Submit</Button>
       </Box>
       
    </div>
  )
}

export default Empform