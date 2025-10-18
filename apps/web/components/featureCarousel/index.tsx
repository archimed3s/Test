"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Navigation } from "swiper/modules";
import "swiper/css";

export interface Game {
  id: string;
  title: string;
  image: string;
}

export default function FeaturedCarousel({
  featuredCount,
  games,
}: {
  featuredCount: number;
  games: Game[];
}) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <div className="header">
        <div className="header-left">
          <div className="star">★</div>
          <h1 className="title">Featured</h1>
          <span className="count">{featuredCount} games</span>
        </div>
        <div className="header-right">
          <a href="#" className="see-all" aria-label="See all featured games">
            SEE ALL
          </a>
          <div className="nav">
            <button ref={prevRef} className="nav-btn" aria-label="Previous" />
            <button ref={nextRef} className="nav-btn" aria-label="Next" />
          </div>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Keyboard, A11y]}
        slidesPerView="auto"
        spaceBetween={0}
        keyboard={{ enabled: true }}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        onBeforeInit={(swiper) => {
          // @ts-ignore Swiper's types for external nav are permissive
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-ignore
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        className="carousel"
      >
        {games.map((g) => (
          <SwiperSlide key={g.id} className="slide">
            <article className="card" tabIndex={0} aria-label={g.title}>
              <img src={g.image} alt="" className="thumb" />
              <button
                className="fav"
                aria-pressed="false"
                aria-label={`Add ${g.title} to favorites`}
              >
                ♡
              </button>
              <div className="label">{g.title}</div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
