import { useState, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'

import PublicHome from './pages/public/PublicHome'
import FeedHome from './pages/app/FeedHome'

import axios from 'axios'
import WritePage from './pages/app/WritePage'
import PostPage from './pages/app/PostPage'
import AdminPage from './pages/admin/AdminPage'
import EditPage from './pages/admin/EditPage'
import UsersPage from './pages/app/UsersPage'
import AdminLogin from './pages/admin/AdminLogin'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAdminLogin, setIsAdminLogin] = useState(false)
  

  // TO check the logn for the usr 
  useEffect(() => {
    async function checkAuth() {
    
      try {
        await axios.get("http://localhost:8500/api/users/me", {
          withCredentials: true
        });

        setIsLoggedIn(true);
      } catch {
        setIsLoggedIn(false);
      }
    }  
    checkAuth();
  }, []);


  return (
    <Routes>

        {!isLoggedIn && (
        <Route
          path="/"
          element={
           <PublicHome setIsLoggedIn= {setIsLoggedIn}/>
          }
        />
      )}

      {isLoggedIn && (
        <Route
          path="/"
          element={
            <FeedHome/>
          }
        />

      )}

       <Route path='/new-story' element={<WritePage/>}></Route>

      <Route path="/post/:id" element={<PostPage />} />

      {isAdminLogin && <Route path='/admin' element={<AdminPage setIsAdminLogin = {setIsAdminLogin}/>}/>}

      {!isAdminLogin && <Route path='/admin' element={<AdminLogin setIsAdminLogin={setIsAdminLogin}/>}/> }
      

      <Route path='/admin/edit/:id' element= {<EditPage/>}/>

      <Route path="/admin/users" element={<UsersPage />} />
      
    </Routes>
  )
  
}

export default App
