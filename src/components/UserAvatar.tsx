
import { getUserData } from "@/utils/authUtils";
import profileImage from "@/assets/jonathan-profile.jpg";

const UserAvatar = () => {
  const userData = getUserData();
  
  if (!userData) return null;
  
  return (
    <div className="h-12 w-12 rounded-full overflow-hidden border-3 border-white shadow-md">
      <img 
        src={profileImage} 
        alt={userData.fullName} 
        className="h-full w-full object-cover"
      />
    </div>
  );
};

export default UserAvatar;
