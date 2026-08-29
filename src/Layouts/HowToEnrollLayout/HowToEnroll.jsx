import React from 'react'
import HowtoenrollHero from '../../components/sections/HowtoenrollHero'
import StepOne from '../../components/sections/StepOne'
import StepTwo from '../../components/sections/StepTwo'
import ProgramTimeline from '../../components/sections/ProgramTimeline'
import BusinessChallenge from '../../components/sections/BusinessChallenge'
import HowAriseBusinessChallenge from '../../components/sections/HowAriseBusinessChallenge'
const HowToEnroll = () => {
  return (
    <div>
      <HowtoenrollHero />
      <StepOne />
      <StepTwo />
      <ProgramTimeline />
      <HowAriseBusinessChallenge />
      <BusinessChallenge />
    </div>
  )
}

export default HowToEnroll