import React from 'react'
import Header from '../../components/header/Header'
import Empowering from '../../components/sections/Empowering'
import WhoShouldEnroll from '../../components/sections/WhoShouldEnroll'
import HowItWorks from '../../components/sections/HowItWorks'
import EnrollNow from '../../components/sections/EnrollNow'
import GetInTouch from '../../components/sections/GetInTouch'

const Homepage = () => {
  return (
    <div>
          <Header />
          <Empowering />
          <EnrollNow />
          <WhoShouldEnroll />
          <HowItWorks />
          <GetInTouch />
    </div>
  )
}

export default Homepage