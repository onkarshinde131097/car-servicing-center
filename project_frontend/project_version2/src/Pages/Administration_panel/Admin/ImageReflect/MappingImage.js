import React from "react"
import defaultProfileImage from "../../../../Assets/images/admindefaultprofile.jpg"

const MappingImage = ({profile}) => {
    return (
        <tr>
            <td>
                { profile.profile_photo == 'no_image' ?
                    <img
                        src={defaultProfileImage}
                        alt="onkar shinde"
                        className=""
                        height={500}
                        width={480}
                    />
                :
                <>
                    { profile.documents == 'no_documents' ?
                        <img
                            src='https://pngimg.com/uploads/cv/cv_PNG41.png'
                            alt="onkar shinde"
                            className=""
                            height={500}
                            width={480}
                        />
                        :
                        <img
                            src={'http://localhost:4000/' + profile.profile_photo}
                            alt="onkar shinde"
                            className=""
                            height={500}
                            width={480}
                        />
                    }
                </>
                }
            </td>
        </tr>
    )
  } 
  export default MappingImage