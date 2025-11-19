import FeaturedCourses from "@/components/FeaturedCourses";
import Herosection from "@/components/Herosection";
import WHYCHOOSEUS from "@/components/WHYCHOOSEUS";
import MusicSchoolTestimonials from "@/components/TestimonialCards";
import Upcomingwebinar from "@/components/Upcomingwebinar";
import Instructors from "@/components/Instructors";
import Footer from "@/components/Footer";
export default function Home() {
  return (
      <>
      <main className="min-h-screen bg-black/[0.9] antialiased
      bg-grid-white/[0.02]">
      <Herosection/>
      <FeaturedCourses/>
      <WHYCHOOSEUS/>
      <MusicSchoolTestimonials/>
      <Upcomingwebinar/>
      <Instructors/>
      <Footer/>
      </main>
      </>
  );
}
