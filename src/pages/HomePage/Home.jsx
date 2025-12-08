import React from 'react'
import HeroSection from './HeroSection'
import Featured from './Featured'
import ShopByCategories from './ShopByCategories'
import PromotionalBanner from './PromotionalBanner'
import ShopCollection from './ShopCollection'
import LatestArticles from './LatestArticles'
import NewsletterBanner from './NewsletterBanner'
import InstagramFeed from './InstagramFeed'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <Featured />
      <ShopByCategories />
      <PromotionalBanner />
      <ShopCollection />
      <LatestArticles />
      <NewsletterBanner />
      <InstagramFeed />
    </div>
  )
}

export default Home
