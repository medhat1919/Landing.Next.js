import "./globals.css";
  import Hero from "./components/Hero";
import Landing from "./components/Landing";
import Meter from "./components/Meter";
import  Our from "./components/Our";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <div>
      <Hero />
      <Landing />
      <Meter />
      <Our /> 
      <Footer/>
    </div>
  );
}
