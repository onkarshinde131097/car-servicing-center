import React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  pt: 2,
  px: 4,
  pb: 3,
};

function ChildModal() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate()

  const handleOpen = () => {
    setOpen(true);
  }

  const handleClose = () => {
    setOpen(false);
  }

  function Rendering(){
      console.log(open);
      navigate('/deletemastertable')
  }

  return (
    <React.Fragment>
      <Button onClick={handleOpen}>READ WARNING</Button>
      <Button onClick={()=>{Rendering()}}>I KNOW</Button>
      <Modal
        hideBackdrop
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ ...style, width: 400 }}>
          <h2 id="child-modal-title" style={{color:'rgb(255, 1, 1)'}}>WARNING</h2>
          <p id="child-modal-description">
          This function contains some features which deleted your selected details permanentaly, Due to which Organizational data inturepted accordingly...
          </p>
          <Button onClick={handleClose}>CLOSE WARNING</Button>
        </Box>
      </Modal>
    </React.Fragment>
  );
}

function DeleteModal() {
  const [open, setOpen] = React.useState(true);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleOpen}></Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
      >
        <Box sx={{ ...style, width: 600 }}>
          <h3 id="parent-modal-title" style={{color:'rgb(255, 1, 1)'}}>DELETE WARNING</h3>
          <p id="parent-modal-description">
            Hey Admin, Please gone through the warning, if you aware about it Please click the below 'I know' button.
          </p>
          <ChildModal />
        </Box>
      </Modal>
    </div>
  );
}

export default DeleteModal
