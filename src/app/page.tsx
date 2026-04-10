"use client";

import PresentationController from "@/components/PresentationController";
import Slide1Title from "@/components/slides/Slide1Title";
import Slide2Problem from "@/components/slides/Slide2Problem";
import Slide3Solution from "@/components/slides/Slide3Solution";
import Slide4Features from "@/components/slides/Slide4Features";
import Slide5HowItWorks from "@/components/slides/Slide5HowItWorks";
import Slide6Architecture from "@/components/slides/Slide6Architecture";
import Slide7TechStack from "@/components/slides/Slide7TechStack";
import Slide8Impact from "@/components/slides/Slide8Impact";
import Slide9LiveDemo from "@/components/slides/Slide9LiveDemo";
import Slide11Roadmap from "@/components/slides/Slide11Roadmap";
import Slide10Closing from "@/components/slides/Slide10Closing";

export default function Home() {
  const slides = [
    <Slide1Title key="1" />,
    <Slide2Problem key="2" />,
    <Slide3Solution key="3" />,
    <Slide4Features key="4" />,
    <Slide5HowItWorks key="5" />,
    <Slide6Architecture key="6" />,
    <Slide7TechStack key="7" />,
    <Slide8Impact key="8" />,
    <Slide11Roadmap key="9" />,
    <Slide9LiveDemo key="10" />,
    <Slide10Closing key="11" />
  ];

  return <PresentationController slides={slides} />;
}
