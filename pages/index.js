import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Programs from '../components/Programs'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Naturopathy Organization</title>
        <meta name="description" content="Nature-first naturopathy programs: detox, nutrition, movement, and lifestyle coaching." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Naturopathy Organization" />
        <meta property="og:description" content="Holistic, evidence-informed naturopathy programs to restore balance and vitality." />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <section id="about">
          <div className="container">
            <h2>About Us</h2>
            <p className="lead">We maximize natural healing principles with modern lifestyle science. Our programs emphasize whole-food nutrition, movement, and sustainable habits to build lifelong health.</p>
          </div>
        </section>
        <Programs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
