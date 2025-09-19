import React, {useState} from "react";
import { Card } from "antd";
import { EditOutlined, DeleteOutlined, HeartOutlined, MailOutlined, PhoneOutlined, GlobalOutlined, HeartFilled
} from "@ant-design/icons";

const UserCard = ({ profileDetails, onEdit, onDelete }) => {
  const {name, email, phone, website, username} = profileDetails;  
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
  }
  return (
    <Card className="profile-card"
      hoverable
      cover={<img alt={username} className="profile-img" src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${name}&options[mood][]=happy`} />}
      actions={[
        !liked ?(<HeartOutlined
          key="dislike"
          onClick={handleLike}
        />) : (<HeartFilled
            key="like"
            onClick={handleLike}
            style={{ color: "red" }} 
          />) ,
        <EditOutlined key="edit" onClick={onEdit} />,
        <DeleteOutlined key="delete" onClick={onDelete} />
      ]}
    >
      <Card.Meta
        title={name}
        description={
          <div className="profile-content">
            <div className="p-details">
              <MailOutlined /> 
              <p>{email}</p>
            </div>
            <div className="p-details">
              <PhoneOutlined /> 
              <p>{phone}</p>
            </div>
            <div className="p-details">
              <GlobalOutlined /> 
              <p>{website}</p>
            </div>
          </div>
        }
      />
    </Card>
  );
};

export default UserCard;