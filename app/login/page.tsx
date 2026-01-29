import Testimonials from "../components/login/Login";
import Header from "../components/Header";
import Login from "../components/login/Login";
export const metadata = {
  title: "Login | NexaAI",
  description: "Trusted by industry leaders worldwide",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#010205]">
       <Header /> 
      <Login />
    </main>
  );
}

