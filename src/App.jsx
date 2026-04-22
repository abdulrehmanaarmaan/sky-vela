import BestDeals from "./components/BestDeals"
import Experiences from "./components/Experiences"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import SpecialOffers from "./components/SpecialOffers"
import TopRated from "./components/TopRated"

function App() {

  return (
    <>
      <header>
        <Navbar />
      </header>

      <main className="bg-[#EDEEF1]">
        <section>
          <Hero />
        </section>

        <section>
          <BestDeals />
        </section>

        <section>
          <TopRated />
        </section>

        <section>
          <Experiences />
        </section>

        <section>
          <SpecialOffers />
        </section>
      </main >

      <Footer />
    </>
  )
}

export default App
