import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Rooms from '@/components/Rooms'
import About from '@/components/About'
import Booking from '@/components/Booking'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import MobileBar from '@/components/MobileBar'
import FloatingButtons from '@/components/FloatingButtons'

// Trang được render tĩnh trên server: Google đọc được toàn bộ nội dung ngay trong HTML.
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#noi-dung">
        Bỏ qua tới nội dung chính
      </a>
      <Header />
      <main id="noi-dung">
        <Hero />
        <Rooms />
        <About />
        <Booking />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
      <MobileBar />
    </>
  )
}
