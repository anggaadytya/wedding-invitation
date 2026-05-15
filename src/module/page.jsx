"use client";

import { useState } from "react";
import OpeningSection from "./OpeningSection";
import HeroSection from "./HeroSection";
import CoupleSection from "./CoupleSection";
import CountdownSection from "./CountdownSection";
import EventSection from "./EventSection";
import GallerySection from "./GalerySection";
import LoveStorySection from "./LovestorySection";
import GiftSection from "./GiftSection";
import WishesSection from "./WishesSection";

export default function PageSection() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      {!opened && <OpeningSection onOpen={() => setOpened(true)} />}

      {opened && (
        <>
          <HeroSection />
          <CoupleSection />
          <CountdownSection />
          <EventSection />
          <GallerySection />
          <LoveStorySection />
          <GiftSection />
          <WishesSection />
        </>
      )}
    </>
  );
}
