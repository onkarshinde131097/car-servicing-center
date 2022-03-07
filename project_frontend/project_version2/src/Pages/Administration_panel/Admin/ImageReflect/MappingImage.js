import React from "react"

const MappingImage = ({profile}) => {
    return (
        <tr>
            <td>
            <img
                src={'http://localhost:4000/' + profile.profile_photo}
                alt="onkar shinde"
                className=""
            />
            </td>
        </tr>
    )
  } 
  export default MappingImage