import React from "react"
import { URL } from './../../../../config';

const Mappingdocuments = ({profile}) => {
    return (
        <tr>
            <td>
                {   profile.documents == 'no_documents' ?
                    <img
                        src='https://pngimg.com/uploads/cv/cv_PNG41.png'
                        alt="onkar shinde"
                        className=""
                        height={400}
                        width={380}
                    />
                    :
                    <img
                        src={`${URL}/` + profile.documents}
                        alt="onkar shinde"
                        className=""
                        height={400}
                        width={380}
                    />
                }
            </td>
        </tr>
    )
  } 
  export default Mappingdocuments