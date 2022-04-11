import React from "react"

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
                        src={'http://localhost:4000/' + profile.documents}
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