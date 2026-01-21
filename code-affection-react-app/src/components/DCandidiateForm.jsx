
import React, { useState, useEffect } from 'react'
import { Grid, TextField, FormControl, InputLabel, Select, Menu, MenuItem, Button, FormHelperText } from '@mui/material'
import useForm from './useForm.jsx'
import * as actions from '../actions/dCandidate'
import { connect } from 'react-redux'
import { create } from '../actions/dCandidate.js';
import { toast } from 'react-toastify';

  const styles = {
    root: {
      "& .MuiTableCell-root": {
        margin: "8px",
        minWidth: "200px"
      }
    },
    formControl: { minWidth: "200px" },
    smMargin: { margin: "3px" }
  };

const InitialFieldValues = {
    id: 0,
    fullName: '',
    mobile: '',
    bloodGroup: '',
    email: '',
    age: '',
    address: ''
}

const DCandidateForm = (props) => {

  const validate = (fieldValues = values) => {
      let temp = {...errors}
      if ('fullName' in fieldValues)
          temp.fullName = fieldValues.fullName ? "" : "This field is required."
      if ('mobile' in fieldValues)
          temp.mobile = fieldValues.mobile ? "" : "This field is required."
      if ('bloodGroup' in fieldValues)
          temp.bloodGroup = fieldValues.bloodGroup ? "" : "This field is required."
      if ('email' in fieldValues)
          temp.email = (/$^|.+@.+..+/).test(fieldValues.email) ? "" : "Email is not valid."

    setErrors({
        ...temp
    })

    if(fieldValues === values)
        return Object.values(temp).every(x => x === "")
  }

    const  { 
    values, 
    setValues, 
    errors,
    setErrors,
    handleInputChange,
    resetForm
} = useForm(InitialFieldValues, validate, props.setCurrentId);

const handleSubmit = e => {
    e.preventDefault();
    if (validate()) {
     const onSuccess = () => {
        props.setCurrentId(0);
        resetForm();
        props.fetchAllDCandidates();
        toast.success("Submitted successfully");
     }

      if(props.currentId == 0){
            props.createDCandidate(values, onSuccess);
        }
        else {
            props.updateDCandidate(props.currentId, values, onSuccess);
        }
      //props.addOrEdit(submissionValues);
    }
  }

  useEffect(() => {
    if (props.currentId !== 0) {
        const dCandidate = props.dCandidateList.find(x => x.id === props.currentId);
        setValues({
            ...dCandidate
        })
        setErrors({})
    }
  }, [props.currentId, props.dCandidateList]);

  return (
    <form autoComplete="off" noValidate sx={styles.root} onSubmit={handleSubmit}>
        <Grid container spacing={2}>
            <Grid item size={6}>
                <TextField 
                name="fullName" 
                variant="outlined" 
                label="Full Name" 
                value={values.fullName}
                onChange={handleInputChange}    
                {...(errors.fullName && {error:true, helperText:errors.fullName})}
                sx={{ mb: 2 }}
                 />
           
                <TextField 
                name="email" 
                variant="outlined"
                label="Email" 
                value={values.email}
                onChange={handleInputChange}
                {...(errors.email && {error:true, helperText:errors.email})}
                sx={{ mb: 2 }}
                 />
           
                <FormControl variant="outlined"
                {...(errors.bloodGroup && {error:true})}
                sx={styles.formControl}>
                    <InputLabel>Blood Group</InputLabel>
                    <Select
                        name="bloodGroup"
                        value={values.bloodGroup}
                        onChange={handleInputChange}
                        label="Blood Group"
                    >
                        <MenuItem value="">Select Blood Group</MenuItem>
                        <MenuItem value="A+">A+</MenuItem>
                        <MenuItem value="A-">A-</MenuItem>
                        <MenuItem value="B+">B+</MenuItem>
                        <MenuItem value="B-">B-</MenuItem>
                        <MenuItem value="AB+">AB+</MenuItem>
                        <MenuItem value="AB-">AB-</MenuItem>
                        <MenuItem value="O+">O+</MenuItem>
                        <MenuItem value="O-">O-</MenuItem>
                    </Select>
                    {errors.bloodGroup && <FormHelperText>{errors.bloodGroup}</FormHelperText>}
                </FormControl>
            </Grid>
             <Grid item size={6}>
                <TextField 
                name="mobile" 
                variant="outlined"
                label="Phone Number" 
                value={values.mobile}
                onChange={handleInputChange}
                {...(errors.mobile && {error:true, helperText:errors.mobile})}
                sx={{ mb: 2 }}
                 />
                 <TextField 
                name="age" 
                variant="outlined"
                label="Age" 
                value={values.age}
                onChange={handleInputChange}
                sx={{ mb: 2 }}
                 />
                 <TextField 
                name="address" 
                variant="outlined"
                label="Address" 
                value={values.address}
                onChange={handleInputChange}
                 />
                 <div>
                    <Button
                    variant="contained"
                    sx={styles.smMargin}
                    color="primary"
                    type="submit"
                    >
                        Submit
                    </Button>
                        <Button
                        sx={styles.smMargin}
                    variant="contained"
                    onClick={resetForm}
                    color="secondary"
                    >
                        Reset
                    </Button>
                 </div>
            </Grid>
        </Grid>
    </form>
  )
}
const  mapStateToProps = (state) => (
  {
    dCandidateList: state.dCandidate.list
  }
)

const mapActionToProps = {
  createDCandidate: actions.create,
  updateDCandidate: actions.update,
  fetchAllDCandidates: actions.fetchAll
}

export default connect(mapStateToProps, mapActionToProps)(DCandidateForm)