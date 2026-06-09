import "./globals.css"
import "./main.css"
import EventSignupPage from "../components/signup/page"
import Image from "next/image";
import Background from "../images/background.png"
export default function Home() {
  return (
   <section className="home-section">
     <Image className="image"
      src={Background}
      
      alt="Background image"
    />
    <div>
   <EventSignupPage />
   </div>
   </section>
  );
}
