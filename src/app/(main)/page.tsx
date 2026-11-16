'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Home, Coffee, Map, Star } from 'lucide-react'
import { Hero } from '@/components/sections/Hero'
import { RoomCard } from '@/components/sections/RoomCard'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll'
import { AnimatedHeading } from '@/components/ui/AnimatedHeading'
import { featuredRooms } from '@/lib/data/rooms'
import { useLang } from '@/context/LanguageContext'
import Testimonials from '@/components/sections/Testimonials'

const whyItems = [
  {
    icon: Home,
    vi: { title: 'Ấm cúng như ở nhà', desc: 'Phòng riêng tư, sạch sẽ, ấm cúng như nhà của bạn.' },
    en: { title: 'Home-like comfort', desc: 'Private, clean rooms, as warm and cosy as your own home.' },
  },
  {
    icon: Coffee,
    vi: { title: 'Vị trí thuận tiện', desc: 'Ngay giữa Phú Nhuận, tiện đi lại, gần chỗ ăn uống, gần trung tâm.' },
    en: { title: 'Convenient location', desc: 'Right in Phú Nhuận, easy to get around, with good food nearby and the centre close by.' },
  },
  {
    icon: Map,
    vi: { title: 'Host am hiểu địa phương', desc: 'Hải và Thanh sẵn sàng gợi ý quán ăn, điểm vui chơi và mọi thứ bạn cần.' },
    en: { title: 'Local hosts', desc: 'Hải and Thanh are always ready with food tips, activity suggestions, and anything you need.' },
  },
  {
    icon: Star,
    vi: { title: 'Trải nghiệm chân thật', desc: 'Chúng tôi không phải khách sạn, mà chia sẻ Sài Gòn với bạn như một người bạn địa phương.' },
    en: { title: 'Authentic experience', desc: 'We are not a hotel. We share our Saigon with you the way a local friend would.' },
  },
]

export default function HomePage() {
  const { lang } = useLang()

  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Brand Intro */}
      <section className="bg-surface py-20 md:py-28">
        <AnimateOnScroll className="max-w-3xl mx-auto px-6 text-center">
          <SectionLabel>
            {lang === 'vi' ? 'Về SpiceHome' : 'About SpiceHome'}
          </SectionLabel>
          <AnimatedHeading as="h2" className="font-playfair text-3xl md:text-4xl text-primary-text mb-6" text={lang === 'vi' ? 'Sống như người địa phương giữa lòng Sài Gòn' : 'Live like a local in the middle of Saigon'} />
          <p className="text-muted-text leading-relaxed text-base md:text-lg">
            {lang === 'vi'
              ? 'Ở SpiceHome, chúng tôi muốn bạn cảm nhận Sài Gòn như một người dân ở đây: ban ngày đường phố nhộn nhịp với chợ địa phương, ban đêm con phố lại yên tĩnh. Chúng tôi luôn sẵn sàng giúp bạn khám phá thành phố.'
              : 'At SpiceHome we want you to experience Saigon like a local: busy streets and local markets by day, a quiet neighbourhood at night. We are always ready to help you explore the city.'}
          </p>
        </AnimateOnScroll>
      </section>

      {/* 3. Featured Rooms */}
      <section className="bg-background py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <AnimateOnScroll className="text-center mb-14">
            <SectionLabel>
              {lang === 'vi' ? 'Phòng nổi bật' : 'Featured Rooms'}
            </SectionLabel>
            <AnimatedHeading as="h2" className="font-playfair text-3xl md:text-4xl text-primary-text" text={lang === 'vi' ? 'Không gian của bạn' : 'Your space'} />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredRooms.map((room, i) => (
              <AnimateOnScroll key={room.id} delay={i * 100}>
                <RoomCard room={room} layout="card" />
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="text-center mt-12">
            <Link
              href="/rooms"
              className="btn btn-outline-dark"
            >
              {lang === 'vi' ? 'Xem tất cả phòng' : 'View All Rooms'}
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* 4. Why SpiceHome */}
      <section className="bg-surface py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <AnimateOnScroll className="text-center mb-14">
            <SectionLabel>
              {lang === 'vi' ? 'Tại sao chọn chúng tôi' : 'Why SpiceHome'}
            </SectionLabel>
            <AnimatedHeading as="h2" className="font-playfair text-3xl md:text-4xl text-primary-text" text={lang === 'vi' ? 'Chúng tôi khác biệt ra sao' : 'What makes us different'} />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {whyItems.map((item, i) => {
              const Icon = item.icon
              const content = lang === 'vi' ? item.vi : item.en
              return (
                <AnimateOnScroll key={i} delay={i * 100} className="text-center group">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4
                                  transition-[background-color,transform] duration-300 group-hover:bg-accent group-hover:scale-110">
                    <Icon size={20} className="text-accent transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="font-playfair text-lg text-primary-text mb-2">{content.title}</h3>
                  <p className="text-sm text-muted-text leading-relaxed">{content.desc}</p>
                </AnimateOnScroll>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <Testimonials bgImage="/images/common-area.jpg" />

      {/* 6. Local Guide Teaser */}
      <section className="relative bg-dark py-20 md:py-28 overflow-hidden">
        <Image
          src="/images/common/area1.jpg"
          sizes="100vw"
          alt="Phú Nhuận neighbourhood"
          fill
          className="object-cover opacity-20"
        />
        <AnimateOnScroll className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <SectionLabel className="text-accent">
            {lang === 'vi' ? 'Khám phá xung quanh' : 'Explore the neighbourhood'}
          </SectionLabel>
          <AnimatedHeading as="h2" className="font-playfair text-3xl md:text-4xl text-white mb-6" text={lang === 'vi' ? 'Phú Nhuận, Sài Gòn nguyên bản' : 'Phú Nhuận, authentic Saigon'} />
          <p className="text-white/70 leading-relaxed mb-10">
            {lang === 'vi'
              ? 'Từ tô phở sáng sớm đến phố đi bộ về khuya, chúng tôi đã soạn sẵn một bản hướng dẫn địa phương dành riêng cho bạn.'
              : 'From an early morning bowl of phở to a late-night walking street, we\'ve put together a local guide just for you.'}
          </p>
          <Link
            href="/local-guide"
            className="btn btn-primary"
          >
            {lang === 'vi' ? 'Xem Hướng Dẫn Địa Phương' : 'Explore Local Guide'}
          </Link>
        </AnimateOnScroll>
      </section>

      {/* 7. Book CTA */}
      <section className="bg-accent py-16 md:py-20">
        <AnimateOnScroll className="max-w-3xl mx-auto px-6 text-center">
          <AnimatedHeading as="h2" className="font-playfair text-3xl md:text-4xl text-white mb-4" text={lang === 'vi' ? 'Sẵn sàng đặt phòng?' : 'Ready to book?'} />
          <p className="text-white/80 mb-8 leading-relaxed">
            {lang === 'vi'
              ? 'Đặt phòng qua Airbnb nhanh, an toàn và được Airbnb Guest Protection bảo vệ.'
              : 'Booking through Airbnb is fast and secure, and covered by Airbnb Guest Protection.'}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <a
              href="https://www.airbnb.com/users/show/479055797"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white"
            >
              {lang === 'vi' ? 'Đặt Phòng Ngay' : 'Book on Airbnb'}
            </a>
            <a
              href="https://beacons.ai/spicehomesaigon"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-on-accent"
            >
              {lang === 'vi' ? 'Đặt Trực Tiếp' : 'Book Directly'}
            </a>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  )
}
