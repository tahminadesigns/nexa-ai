import Testimonials from "../components/testimonials/Testimonials";
import Header from "../components/Header";
export const metadata = {
  title: "Testimonials | NexaAI",
  description: "Trusted by industry leaders worldwide",
};

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#010205]">
       <Header /> 
      <Testimonials />
    </main>
  );
}
