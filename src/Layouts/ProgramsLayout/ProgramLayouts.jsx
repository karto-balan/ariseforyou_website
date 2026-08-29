import React from 'react'
import ESBCertifiedSection from '../../components/sections/ESBCertifiedSection'
import GlobalRecognitionCard from '../../components/sections/GlobalRecognitionCard'
import ESBHelp from '../../components/sections/ESBHelp'
import WhatYouWillLearn from '../../components/sections/Learn'
import ESBCertification from '../../components/sections/ESBCertification'
import ProgramsHero from '../../components/sections/ProgramsHero'

const ProgramLayouts = () => {
  return (
    <div>
        <ProgramsHero />
        <ESBCertification />
        <ESBCertifiedSection />
        <WhatYouWillLearn />
        <ESBHelp />
        <GlobalRecognitionCard />
    </div>
  )
}

export default ProgramLayouts