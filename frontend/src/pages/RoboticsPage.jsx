
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import RoboticsHero from '../sections/RoboticsHero'
import RoboticsResources from '../sections/RoboticsResources'
import RoboticsContact from '../sections/RoboticsContact'

function RoboticsPage() {
  return (
    <>
      <Navbar page="robotics" />

      <main className="robotics-page">
        <RoboticsHero />

        <RoboticsResources />

      <RoboticsContact />
      </main>

      <Footer />
    </>
  )
}

export default RoboticsPage
