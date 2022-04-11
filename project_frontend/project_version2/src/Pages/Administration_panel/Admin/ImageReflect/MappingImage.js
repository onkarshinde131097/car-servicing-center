import React from "react"
import Image from "../../../../Assets/images/admindefaultprofile.jpg"

const MappingImage = ({profile}) => {
    return (
        <tr>
            <td>
                { profile.profile_photo == 'no_image' ?
                    <img
                        src={Image}
                        alt="onkar shinde"
                        className=""
                        height={400}
                        width={380}
                    />
                :
                    <img
                        src={'http://localhost:4000/' + profile.profile_photo}
                        alt='no-onkar'
                        className=""
                        height={400}
                        width={380}
                    />
                }
            </td>
        </tr>
    )
  } 
  export default MappingImage