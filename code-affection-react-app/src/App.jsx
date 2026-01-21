import { useState } from 'react'
import './App.css'
import { store } from './actions/store.js';
import { Provider } from 'react-redux';
import DCandidates from './components/DCandidates.jsx';
import { Container } from "@mui/material";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Provider store={store}>  
         <Container >
        </Container>
        <DCandidates />
        <ToastContainer />
      </Provider>
    </>
  )
}

export default App
