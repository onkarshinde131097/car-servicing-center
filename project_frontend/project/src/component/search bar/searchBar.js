import React from 'react'
import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import { toast } from 'react-toastify'
import axios from 'axios'
// import { useNavigate } from 'react-router'
import { URL } from '../../config'
import { Dropdown,Button,FormControl,InputGroup,} from 'react-bootstrap'

function SearchBar() {

    return <div>
        <InputGroup className="mb-3">
            <FormControl aria-label="Text input with dropdown button" />
        </InputGroup>
  </div>;
}

export default SearchBar;
