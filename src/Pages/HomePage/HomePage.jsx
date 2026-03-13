import Nav from "../../components/Nav/Nav"
import HeroSection from "../../components/HeroSection/HeroSection"
import CardSection from "../../components/CardSection/CardSection"
import Ribbon from "../../components/atoms/Ribbon/Ribbon"

function HomePage() {
  return (
    <>
      <Ribbon text="SHOP OUR ICONIC JOHN HARDY JEWELRY ONLY THIS MONTH!"/>
      <Nav />
      <HeroSection />
      <CardSection />
    </>
  )
}

export default HomePage
