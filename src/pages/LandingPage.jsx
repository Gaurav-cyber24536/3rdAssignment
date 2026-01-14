import { Card } from '@mui/material';
import HeaderImg from '../assets/headerImage.webp'
import Products from '../components/Products';

const LandingPage = () => {
  return (
    <div className="landing-page">
        <section className="header-section">
            <img src={HeaderImg} alt="headerImg" />
        </section>
        <section className="heading">
            <h2>All Products</h2>
        </section>
        <section className="all-products">
        <Products/>
        </section>
    </div>
  )
}

export default LandingPage;