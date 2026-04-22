import BestDeals from "./components/BestDeals"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"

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
      </main >
    </>
  )
}

export default App
