'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { useLang } from '@/context/LanguageContext'
import { AnimatedHeading } from '@/components/ui/AnimatedHeading'

export function Hero() {
  const { lang } = useLang()

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/common/area3.jpg"
        alt="SpiceHome Homestay"
        fill
        priority
        sizes="100vw"
        className="object-cover kenburns"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 pt-20 pb-24 max-w-4xl mx-auto w-full">
        <p className="hero-text text-xs font-medium uppercase tracking-widest text-accent mb-5 md:mb-6">
          {lang === 'vi' ? 'Phú Nhuận · Hồ Chí Minh' : 'Phú Nhuận · Ho Chi Minh City'}
        </p>

        <AnimatedHeading
          as="h1"
          key={lang}
          delay={200}
          className="font-playfair italic text-white text-[2.1rem] leading-[1.2] md:text-5xl md:leading-tight mb-5 md:mb-6"
          lines={lang === 'vi'
            ? ['Không gian lưu trú ấm cúng', 'giữa lòng Sài Gòn']
            : ['Your cozy home', 'in the heart of Saigon']}
        />

        <p className="hero-text-delay font-inter text-white/80 text-base md:text-lg max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed">
          {lang === 'vi'
            ? 'Không chỉ là nơi lưu trú, mà là một góc Sài Gòn ấm áp để bạn tận hưởng và nghỉ ngơi.'
            : 'Cozy, authentic stays — we don\'t just rent you a room, we share our Saigon with you.'}
        </p>

        {/* Phone: one main button, two secondary side by side. Desktop: one row. */}
        <div className="hero-cta grid grid-cols-2 gap-3 max-w-sm mx-auto sm:max-w-none sm:flex sm:items-center sm:justify-center sm:gap-4">
          <Link href="/rooms" className="btn btn-primary col-span-2 text-sm">
            {lang === 'vi' ? 'Xem Phòng' : 'Explore Rooms'}
            <ArrowRight size={15} className="btn-arrow" />
          </Link>
          <a
            href="https://www.airbnb.com/users/show/479055797"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light px-3 sm:px-7 sm:text-sm"
          >
            {lang === 'vi' ? 'Xem trên Airbnb' : 'View on Airbnb'}
          </a>
          <a
            href="https://beacons.ai/spicehomesaigon"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline px-3 sm:px-7 sm:text-sm"
          >
            {lang === 'vi' ? 'Đặt Trực Tiếp' : 'Book Directly'}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 inset-x-0 flex justify-center pointer-events-none">
        <ChevronDown size={26} className="text-white/50 animate-bounce" />
      </div>
    </section>
  )
}
