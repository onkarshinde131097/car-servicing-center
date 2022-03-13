import { React } from 'react';
import { ReactDOM } from 'react-dom';
import { URL } from './../../../../config';
import axios from 'axios';
import ServiceCard from './../../../../component/cards/workerCards/ServiceCard';

function ServiceDetailsListinfo() {

    const url= `${URL}/worker/W_servicedetails`
    axios.get(url).then((response) =>{
        console.log(response.data);
    })


return(
<div>
<ServiceCard />
</div>

)
}


export default ServiceDetailsListinfo