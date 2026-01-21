import React, {useState, useEffect } from 'react'
import { connect } from 'react-redux'
import * as actions from '../actions/dCandidate'
import { Paper, Grid, Table } from '@mui/material';
import { styled } from '@mui/material/styles';
import DCandidateForm from './DCandidiateForm.jsx';
import { TableBody, TableCell, TableContainer, TableHead, TableRow, ButtonGroup, Button } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));
//import DCandidateList from './DCandidateList.jsx';
const DCandidates = (props) => {
  const [currentId, setCurrentId] = useState(0);
  
  useEffect(() => {
    props.fetchAllDCandidates()
  }, []);

  const onDelete = (id) => {
    if (window.confirm('Are you sure to delete this record?'))
    {
      props.deleteDCandidate(id, () => {
        props.fetchAllDCandidates();
        toast.success("Deleted successfully");
      })
    }
  }

  const styles = {
    root: {
      "& .MuiTableCell-head": {
        fontSize: "1.25rem",
        backgroundColor: "#eeeeee"
      }
    },
    paper: { margin: 2, padding: 2 }
  };

    return (

     <Paper sx={styles.paper} elevation={3}>
      
      {/* <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
  {Array.from(Array(6)).map((_, index) => (
    <Grid key={index} size={{ xs: 2, sm: 4, md: 4 }}>
      <Item>{index + 1}</Item>
    </Grid>
  ))}
</Grid> */}

      <Grid container spacing={2}>
        <Grid item size={4}>
          <DCandidateForm {...{currentId, setCurrentId}}/>
        </Grid>
        <Grid item size={8} sx={{padding: 2}}>
          <TableContainer>
            <Table>
              <TableHead sx={styles.root}>
                <TableRow>
                  <TableCell>Full Name</TableCell>
                  <TableCell>Phone Number</TableCell>   
                  <TableCell>Blood Group</TableCell>
                  <TableCell>Age</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {props.dCandidateList.map((record, index) => {
                  return (<TableRow key={index} hover>
                    <TableCell>{record.fullName}</TableCell>  
                    <TableCell>{record.mobile}</TableCell>
                    <TableCell>{record.bloodGroup}</TableCell>
                    <TableCell>{record.age}</TableCell>
                    <TableCell>{record.address}</TableCell>
                    <TableCell>{record.email}</TableCell>
                    <TableCell>
                      <ButtonGroup variant="text">
                        <Button><EditIcon
                        onClick ={() => {setCurrentId(record.id)}} 
                        color="primary" /></Button>
                        <Button><DeleteIcon
                        onClick={() => {onDelete(record.id)}}
                        color="secondary" /></Button>
                      </ButtonGroup>
                    </TableCell>
                  </TableRow>)
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
     </Paper>
    )
}

const  mapStateToProps = (state) => (
  {
    dCandidateList: state.dCandidate.list
  }
)

const mapActionToProps = {
  fetchAllDCandidates: actions.fetchAll,
  deleteDCandidate: actions.Delete
}

export default connect(mapStateToProps, mapActionToProps)(DCandidates)