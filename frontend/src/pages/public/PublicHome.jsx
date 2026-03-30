import React from 'react'
import Navbar from '../../components/public/Navbar'
import Hero from '../../components/public/Hero'
import Footer from '../../components/public/Footer'
import SignUpModal from '../../components/public/SignUpModal'
import { useState } from 'react'
import SignInModal from '../../components/public/SignInModal'

const PublicHome = ({setIsLoggedIn}) => {
    const [showSignUpModal, setSignUpShowModal] = useState(false)
    const [showSignInModal, setSignInModal] = useState(false)
  return (
    <div className="min-h-screen flex flex-col">
        <Navbar setSignInModal= {setSignInModal} setSignUpShowModal= {setSignUpShowModal}/>
      <Hero setSignInModal = {setSignInModal} />
      <Footer />

      {showSignInModal && <div className='fixed inset-0 bg-black/30 flex justify-center items-center'>
        <SignInModal setSignInModal={setSignInModal} setIsLoggedIn= {setIsLoggedIn}/>
        </div>}

      {showSignUpModal && <div className='fixed inset-0 bg-black/30 flex justify-center items-center'>
        <SignUpModal setSignUpShowModal={setSignUpShowModal} setIsLoggedIn= {setIsLoggedIn}/>
        </div>}

    </div>
  )
}

export default PublicHome
