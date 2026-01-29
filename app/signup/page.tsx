import Testimonials from "../components/signup/Signup";
import Header from "../components/Header";
import Signup from "../components/signup/Signup";
export const metadata = {
  title: "Signup | NexaAI",
  description: "Trusted by industry leaders worldwide",
};

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#010205]">
       <Header /> 
      <Signup/>
    </main>
  );
}
