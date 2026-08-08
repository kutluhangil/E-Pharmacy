import { MainBanner } from './MainBanner'
import { PromoBanners } from './PromoBanners'
import { NearestStores } from './NearestStores'
import { AddPharmacyPromo } from './AddPharmacyPromo'
import { ReviewsSection } from './ReviewsSection'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <div className={styles.page}>
      <MainBanner />
      <PromoBanners />
      <NearestStores />
      <AddPharmacyPromo />
      <ReviewsSection />
    </div>
  )
}
