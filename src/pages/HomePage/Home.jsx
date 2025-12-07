import React from 'react'
import HeroSection from './HeroSection'
import Featured from './Featured'
import ShopByCategories from './ShopByCategories'
import PromotionalBanner from './PromotionalBanner'
import ShopCollection from './ShopCollection'
import LatestArticles from './LatestArticles'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <Featured />
      <ShopByCategories />
      <PromotionalBanner />
      <ShopCollection />
      <LatestArticles />
    </div>
  )
}

export default Home
