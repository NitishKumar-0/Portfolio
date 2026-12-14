import React, { memo } from 'react'
import { ArrowDownToLine, ArrowRight } from 'lucide-react'
import { profile } from '../data/portfolio'

const Hero = memo(function Hero({ navigate }) {
  return <section className="hero" id="home">
    <div className="hero-image" /><div className="hero-shade" />
    <div className="hero-copy"><h1>Hi, I'm<br /><span>Nitish Kumar</span></h1><p className="hero-role">{profile.headline}</p><p className="hero-intro">{profile.intro}</p><div className="hero-actions"><button className="hero-primary" onClick={() => navigate('Projects')}>View Projects <ArrowRight size={16} /></button><a className="hero-secondary" href={profile.resume} download>Download Resume <ArrowDownToLine size={15} /></a></div></div>
  </section>
})

export default Hero
