import React from "react";
import FeedNavbar from "../../components/app/FeedNavbar";
import Feed from "../../components/app/Feed";
import Sidebar from "../../components/app/Sidebar";
import { useEffect, useState } from "react";

import axios from "axios";
import ImageBar from "../../components/app/ImageBar";

const FeedHome = () => {
  
  const [username, setUsername] = useState('')

  useEffect(() => {
    async function getToken() {
      const response = await axios.get("http://localhost:8500/api/users/me", 
        {withCredentials: true});
        setUsername(response.data.username)
    }

    getToken();
  }, []);


  return (
    <>
      <FeedNavbar username={username} />

    
      <main className="grid grid-cols-[1fr_4fr] min-h-screen">
        <ImageBar/>
        <Feed username={username}/>
      </main>
    </>
  );
};

export default FeedHome;
