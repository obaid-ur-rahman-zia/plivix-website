import { useState } from "react";
import Image from "next/image";
import Button from "./common/Button";
import { User, Users } from "lucide-react";

export default function UserAvatar({ user, onLogout }) {
  const [showDialog, setShowDialog] = useState(false);

//   if (user.app_metadata.provider !== "google") return null;

return (
    <div
    className="relative inline-block"
    onMouseEnter={() => setShowDialog(true)}
    onMouseLeave={() => setShowDialog(false)}
    >
      {/* Profile Image */}
      <div className="h-10 w-10 flex items-center justify-center rounded-full overflow-hidden cursor-pointer ring-2 ring-primary transition">
         {user.app_metadata.provider === "google" ? (

             <Image
             src={user.user_metadata.avatar_url}
             alt="USER"
             height={100}
             width={100}
             className="w-full h-full object-cover"
             />
            ) : ( <Users className="h-5 w-5"/>)}
      </div>

      {/* Dialog Below Image */}
      <div
        className={`absolute top-8 -left-1/2 -translate-x-1/2  p-4 w-72 z-50
          transform transition-all duration-300 ease-out
          ${showDialog ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"}`}
      >
        {/* User Info */}
        <div className="bg-white border border-gray-100 p-4 shadow-lg rounded-xl">

        <div className="flex items-center space-x-3 border-b border-gray-200 pb-3 mb-3">
          <div className="h-10 w-10 rounded-full flex items-center justify-center overflow-hidden">
            {user.app_metadata.provider === "google" ? (

             <Image
             src={user.user_metadata.avatar_url}
             alt="USER"
             height={100}
             width={100}
             className="w-full h-full object-cover"
             />
            ) : ( <Users className="h-5 w-5"/>)}

          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">
              {user.user_metadata.full_name}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {user.user_metadata.email}
            </p>
          </div>
        </div>

        {/* Logout Button */}
        <Button
          onClick={onLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2 rounded-lg shadow-sm transition duration-200"
          >
          Logout
        </Button>
              </div>
      </div>
    </div>
  );
}
