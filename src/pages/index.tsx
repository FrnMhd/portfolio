
import Head from "next/head";
import HelloIntro from "@/components/HelloIntro";
import Navbar from "@/components/navbar";
import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import Projects from "@/components/Projects";
import ScrollStory from "@/components/ScrollStory";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <Head>
        <title>Farhan M — Backend & Distributed Systems Engineer</title>
        <meta name="description" content="Backend & distributed systems engineer building high-throughput streaming gateways, asynchronous job engines, and production APIs serving 30,000+ users." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Farhan M — Backend & Distributed Systems Engineer" />
        <meta property="og:description" content="High-throughput streaming gateways, asynchronous job engines, and production APIs serving 30,000+ users." />
        <meta property="og:image" content="/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Farhan M — Backend & Distributed Systems Engineer" />
        <meta name="twitter:description" content="High-throughput streaming gateways, asynchronous job engines, and production APIs serving 30,000+ users." />
        <meta name="twitter:image" content="/og-image.png" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <HelloIntro />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <ExperienceSection />
      <Projects />
      <ScrollStory />
      <AboutSection />
      <ContactSection />
    </>
  );
}
