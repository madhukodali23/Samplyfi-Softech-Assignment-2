import React, { useEffect, useState } from 'react'
import {ThreeDots} from 'react-loader-spinner'
import ProfileCard from './ProfileCard'
import EditUser from './EditUser'

const ProfileFetch = () => {
  const [profileData, setProfileData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  
  useEffect(() =>  {
    const fetchData = async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (response.ok) {
        const data = await response.json();
        setProfileData(data);
        setLoader(false); 
      }
    }
    fetchData();
  }, [])

  const handleDelete = (id) => {
    setProfileData(profileData.filter((user) => user.id !== id));
  };

  const handleUpdate = (updatedUser) => {
    setProfileData(profileData.map((user) => (user.id === updatedUser.id ? updatedUser : user)));
    setEditingUser(null);
  };

  const renderLoadingView = () => (
    <div className="loader-container">
      <ThreeDots 
        height="60" 
        width="60" 
        radius="9"
        color="#000000" 
        ariaLabel="three-dots-loading"
        visible={true}
      />
    </div>
  )
  
  const renderProfileView = () => (
    <ul className="profile-list">
      {profileData.map(eachProfile => (
        <ProfileCard 
          profileDetails={eachProfile} 
          key={eachProfile.id}
          onEdit={() => setEditingUser(eachProfile)}
          onDelete={() => handleDelete(eachProfile.id)}
        />
      ))}
    </ul>
  )
  
  return (
    <div className="profile-container">
      {loader ? renderLoadingView() : renderProfileView()}
      {editingUser && (
        <EditUser
          user={editingUser}
          onCancel={() => setEditingUser(null)}
          onSave={handleUpdate}
        />
      )}
    </div>
  )
}

export default ProfileFetch