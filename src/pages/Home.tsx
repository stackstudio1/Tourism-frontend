import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, BookOpen, Calendar, Compass } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { HeritageVisual } from '../components/HeritageVisual';
import { DAILY_WORSHIP_SCHEDULE } from '../data/worshipSchedule';
import { FESTIVAL_ARCHIVE } from '../data/festivalData';
import { GALLERY_ITEMS } from '../data/galleryData';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const Home: React.FC = () => {
  return (
    <div className="manuscript-bg">
      <PageSEO />

      {/* HERO SECTION */}
      <section className="relative bg-[#38271F] text-[#FFF9EF] border-b-2 border-[#C6A15B] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Text Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs font-nav uppercase tracking-[0.2em] text-[#DFC38A]">
                Sri Sri Radha Madan Mohan Mandir · Sector 11, Raj Nagar, Ghaziabad
              </div>
              <h1
                className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#FFF9EF] leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Discover the Divine Heritage of Krishna Consciousness
              </h1>
              <p className="text-base sm:text-lg font-body text-[#E8D8BD] leading-relaxed max-w-2xl">
                Explore the history, devotion, architecture and spiritual traditions of Sri Sri Radha Madan Mohan Mandir, Ghaziabad.
              </p>

              {/* Primary CTA Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/history"
                  className="px-5 py-3 text-xs sm:text-sm font-nav font-semibold bg-[#C6A15B] text-[#38271F] hover:bg-[#DFC38A] rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Our History
                </Link>
                <Link
                  to="/deities"
                  className="px-5 py-3 text-xs sm:text-sm font-nav font-semibold bg-[#641E24] text-[#FFF9EF] border border-[#C6A15B] hover:bg-[#471318] rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  Discover the Deities
                </Link>
                <Link
                  to="/visit"
                  className="px-5 py-3 text-xs sm:text-sm font-nav font-medium bg-transparent text-[#E8D8BD] border border-[#E8D8BD]/50 hover:border-[#FFF9EF] hover:text-[#FFF9EF] rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  Plan Your Visit
                </Link>
              </div>

              <div className="pt-4 border-t border-[#C6A15B]/30 flex flex-wrap items-center gap-3 text-xs font-nav text-[#DFC38A]">
                <span>Morning Darshan: 4:30 AM – 1:00 PM</span>
                <span aria-hidden="true">·</span>
                <span>Evening Darshan: 4:30 PM – 8:30 PM</span>
                <span aria-hidden="true">·</span>
                <span>R-11/35, Sector 11, Raj Nagar</span>
              </div>
            </div>

            {/* Hero Visual Plate Column */}
            <div className="lg:col-span-5">
              <HeritageVisual
                theme="sandstone-facade"
                imageSrc="/assets/iskcon/gzb-altar-darshan.webp"
                plateNumber="RAJ NAGAR SANCTUARY · EST. 2007"
                title="ISKCON Sri Sri Radha Madan Mohan Mandir, Sector 11, Raj Nagar"
                caption="Documentary exterior photograph of the four-storey Pink Jaipur sandstone sanctuary at R-11/35, Sector 11, Raj Nagar, Ghaziabad, inaugurated in 2007."
                provenanceNote="Official ISKCON Ghaziabad Photograph"
                archFrame={true}
                showOverlayBadge={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED HISTORICAL FACTS & INSTITUTIONAL IDENTITY STRIP */}
      <section
        aria-label="Verified Historical and Institutional Facts"
        className="bg-[#641E24] text-[#FFF9EF] border-b-2 border-[#C6A15B]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#C6A15B]/30">
            <div className="pt-3 sm:pt-0 sm:px-4 first:pl-0">
              <dt className="text-[11px] font-nav uppercase tracking-widest text-[#DFC38A]">
                Established
              </dt>
              <dd className="mt-1 font-heading text-xl font-bold text-[#FFF9EF] tabular-nums">
                2007 (Nityananda Trayodashi)
              </dd>
            </div>
            <div className="pt-3 sm:pt-0 sm:px-4">
              <dt className="text-[11px] font-nav uppercase tracking-widest text-[#DFC38A]">
                Location
              </dt>
              <dd className="mt-1 font-heading text-lg font-bold text-[#FFF9EF]">
                Raj Nagar, Ghaziabad
              </dd>
            </div>
            <div className="pt-3 sm:pt-0 sm:px-4">
              <dt className="text-[11px] font-nav uppercase tracking-widest text-[#DFC38A]">
                Main Deities
              </dt>
              <dd className="mt-1 font-heading text-lg font-bold text-[#FFF9EF]">
                Sri Sri Radha Madan Mohan
              </dd>
            </div>
            <div className="pt-3 sm:pt-0 sm:px-4">
              <dt className="text-[11px] font-nav uppercase tracking-widest text-[#DFC38A]">
                Religious Tradition
              </dt>
              <dd className="mt-1 font-heading text-lg font-bold text-[#FFF9EF]">
                Gaudiya Vaishnavism
              </dd>
            </div>
            <div className="pt-3 sm:pt-0 sm:px-4">
              <dt className="text-[11px] font-nav uppercase tracking-widest text-[#DFC38A]">
                Institutional Affiliation
              </dt>
              <dd className="mt-1 font-heading text-lg font-bold text-[#FFF9EF]">
                ISKCON (Founded 1966)
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* SECTIONS 1, 2 & 3: WELCOME, HISTORICAL INTRODUCTION & 2007 ESTABLISHMENT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              01 · Institutional Welcome &amp; Historical Foundation
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
              A Sacred Sanctuary of Gaudiya Vaishnava Heritage in Ghaziabad
            </h2>
            <p className="font-body text-base text-[#38271F] leading-relaxed drop-cap">
              Welcome to the historical and cultural archive of ISKCON Sri Sri Radha Madan Mohan Mandir, located at R-11/35, Sector 11, Raj Nagar, Ghaziabad, Uttar Pradesh. Standing at the historic crossroads between India’s capital region (ancient Indraprastha) and the sacred river plains of western Uttar Pradesh, this temple serves as a permanent beacon of Bhakti Yoga, Vedic scholarship, classical Indian temple architecture, and compassionate community service.
            </p>
            <p className="font-body text-base text-[#38271F] leading-relaxed">
              The temple’s institutional origins trace back to the dedicated householder congregation that gathered across Ghaziabad prior to 2007. Following the generous contribution of land in Raj Nagar by the Arora family from London—as recorded in the temple’s official historical account—and an intensive three-year construction phase, the four-storey Pink Jaipur sandstone sanctuary was formally inaugurated in 2007 on the auspicious festival of Nityananda Trayodashi under the leadership of His Holiness Gopal Krishna Goswami Maharaj, with a reported participation of approximately 8,000 devotees and citizens.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-nav font-semibold text-[#641E24] hover:text-[#A85C42] underline underline-offset-4"
              >
                <span>Read Institutional Monograph</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/history"
                className="inline-flex items-center gap-2 text-xs font-nav font-semibold text-[#641E24] hover:text-[#A85C42] underline underline-offset-4"
              >
                <span>Explore the 10-Chapter Historical Chronicle</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F6EFE2] border border-[#C6A15B]/50 p-6 sm:p-8 rounded-sm space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
              Archival Milestone Summary (2007 Inauguration)
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              From Congregational Satsang to Permanent Mandir
            </h3>
            <dl className="space-y-3.5 text-sm font-body divide-y divide-[#C6A15B]/30">
              <div className="pt-2 first:pt-0">
                <dt className="font-nav text-xs font-semibold text-[#641E24]">Land Contribution (Reported):</dt>
                <dd className="text-[#38271F]/90 mt-0.5">Contributed by the Arora family from London for the Sector 11, Raj Nagar sanctuary.</dd>
              </div>
              <div className="pt-2.5">
                <dt className="font-nav text-xs font-semibold text-[#641E24]">Construction Duration (Reported):</dt>
                <dd className="text-[#38271F]/90 mt-0.5">Approximately three years of traditional sandstone and marble craftsmanship.</dd>
              </div>
              <div className="pt-2.5">
                <dt className="font-nav text-xs font-semibold text-[#641E24]">Inauguration Occasion:</dt>
                <dd className="text-[#38271F]/90 mt-0.5">2007, on the auspicious Vaishnava appearance day of Sri Nityananda Trayodashi.</dd>
              </div>
              <div className="pt-2.5">
                <dt className="font-nav text-xs font-semibold text-[#641E24]">Guiding Leadership &amp; Attendance:</dt>
                <dd className="text-[#38271F]/90 mt-0.5">Led by His Holiness Gopal Krishna Goswami Maharaj; approximately 8,000 participants reported.</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* SECTION 4 & 5: CONNECTION WITH SRILA PRABHUPADA & PRESIDING DEITIES */}
        <section className="border-t border-[#C6A15B]/45 pt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Srila Prabhupada Card */}
          <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 sm:p-8 rounded-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                02 · Founder-Acharya Lineage
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#641E24]">
                Connection with His Divine Grace Srila Prabhupada
              </h2>
              <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
                Born in Calcutta on 1 September 1896, His Divine Grace A. C. Bhaktivedanta Swami Srila Prabhupada carried the timeless teachings of Sri Chaitanya Mahaprabhu across the oceans in 1965 aboard the steamship <em>Jaladuta</em> and established ISKCON in New York in 1966. Before his departure for the West, Srila Prabhupada personally wrote and printed the first three volumes of his <em>Srimad Bhagavatam</em> in Old Delhi, envisioning a vibrant network of temples across the capital region.
              </p>
              <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
                At ISKCON Ghaziabad, Srila Prabhupada’s books, daily Guru Puja, and spiritual standards form the bedrock of every ceremony and educational discourse.
              </p>
            </div>
            <div>
              <Link
                to="/srila-prabhupada"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-nav font-semibold bg-[#641E24] text-[#FFF9EF] rounded-sm hover:bg-[#471318] transition-colors"
              >
                <span>Read Full Biography of Srila Prabhupada</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Presiding Deities Card */}
          <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 sm:p-8 rounded-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                03 · Sacred Archa-Vigraha Presence
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#641E24]">
                Sri Sri Radha Madan Mohan, Jagannath &amp; Gaura-Nitai
              </h2>
              <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
                Enthroned upon three ornate carved wooden altars in the main marble sanctuary are the temple’s presiding Deities: <strong>Sri Sri Radha Madan Mohan</strong> (representing <em>sambandha-jnana</em>, the revival of the soul’s eternal relationship with Krishna in the lineage of Srila Sanatana Goswami), <strong>Lord Jagannath, Baladeva and Devi Subhadra</strong>, and <strong>Sri Sri Gaura-Nitai</strong> (Sri Chaitanya Mahaprabhu and Nityananda Prabhu).
              </p>
              <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
                Explore the theology, historical iconography, and devotional significance of each altar in our dedicated Deity study.
              </p>
            </div>
            <div>
              <Link
                to="/deities"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-nav font-semibold bg-[#641E24] text-[#FFF9EF] rounded-sm hover:bg-[#471318] transition-colors"
              >
                <span>Explore the Presiding Deities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 6 & 7: ARCHITECTURAL HIGHLIGHTS & SPIRITUAL PHILOSOPHY */}
        <section className="border-t border-[#C6A15B]/45 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <HeritageVisual
              theme="marble-interior"
              imageSrc="/assets/iskcon/wiki-iskcon-delhi-2026.jpg"
              plateNumber="PLATE II-A · SANCTUM CRAFTSMANSHIP"
              title="Carved Wooden Altars & Marble Sanctuary Craftsmanship"
              caption="Ornate golden-carved wooden altar (simhasana) and white marble lattice craftsmanship in the Delhi-NCR ISKCON architectural tradition."
              provenanceNote="Verified ISKCON Sanctuary Photograph"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                04 · Sacred Architecture &amp; Gaudiya Vedanta
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
                Traditional Craftsmanship &amp; The Philosophy of Bhakti
              </h2>
              <p className="font-body text-base text-[#38271F] leading-relaxed">
                Architecturally, Sri Sri Radha Madan Mohan Mandir is a four-storey edifice distinguished by its Pink Jaipur stone exterior, ornately carved wooden altars, Italian marble flooring, gold-leaf ceiling motifs, decorative chandeliers, a spiral staircase, and an integrated fifteen-room guesthouse.
              </p>
              <p className="font-body text-base text-[#38271F] leading-relaxed">
                Philosophically, every stone and ceremony within the sanctuary serves to illuminate the timeless teachings of the <em>Bhagavad-gita</em> and <em>Srimad Bhagavatam</em>—teaching the nine processes of devotional service (<em>Navadha Bhakti</em>) and the congregational chanting of the Hare Krishna Mahamantra.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Link
                to="/architecture"
                className="p-4 bg-[#F6EFE2] border border-[#C6A15B]/50 rounded-sm hover:border-[#641E24] transition-colors group"
              >
                <div className="font-heading text-base font-bold text-[#641E24] group-hover:underline">
                  Temple Architecture &rarr;
                </div>
                <p className="text-xs font-body text-[#38271F]/85 mt-1">
                  Examine the Pink Jaipur sandstone masonry, Italian marble hall, and 15-room guesthouse.
                </p>
              </Link>
              <Link
                to="/philosophy"
                className="p-4 bg-[#F6EFE2] border border-[#C6A15B]/50 rounded-sm hover:border-[#641E24] transition-colors group"
              >
                <div className="font-heading text-base font-bold text-[#641E24] group-hover:underline">
                  Spiritual Philosophy &rarr;
                </div>
                <p className="text-xs font-body text-[#38271F]/85 mt-1">
                  Study Gaudiya Vaishnavism, Bhakti Yoga, Navadha Bhakti, and the Hare Krishna Mahamantra.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 8 & 9: DAILY WORSHIP SCHEDULE & MAJOR FESTIVALS */}
        <section className="border-t border-[#C6A15B]/45 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Daily Worship Timetable Preview (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                  05 · Daily Liturgy
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#641E24] mt-1">
                  Published Daily Worship Schedule
                </h2>
              </div>
              <Link
                to="/daily-worship"
                className="text-xs font-nav font-semibold text-[#641E24] hover:underline whitespace-nowrap"
              >
                Full Liturgical Guide &rarr;
              </Link>
            </div>

            <div className="bg-[#FFF9EF] border border-[#C6A15B]/60 rounded-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#641E24] text-[#FFF9EF] text-xs font-nav uppercase tracking-wider">
                    <th className="py-3 px-4">Programme</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 text-right">Published Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C6A15B]/30 text-sm font-body">
                  {DAILY_WORSHIP_SCHEDULE.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F6EFE2]/70 transition-colors">
                      <td className="py-2.5 px-4 font-medium text-[#38271F]">{item.name}</td>
                      <td className="py-2.5 px-4 text-xs font-nav text-[#38271F]/70">{item.category}</td>
                      <td className="py-2.5 px-4 text-right font-nav font-semibold text-[#641E24] tabular-nums">
                        {item.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs font-body italic text-[#38271F]/75">
              Note: Sanctuary doors close between 1:00 PM and 4:30 PM for the afternoon Deity rest period. Timings may adjust on major festival days.
            </p>
          </div>

          {/* Major Festivals Preview (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                  06 · Sacred Observances
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#641E24] mt-1">
                  Major Annual Vaishnava Festivals
                </h2>
              </div>
              <Link
                to="/festivals"
                className="text-xs font-nav font-semibold text-[#641E24] hover:underline whitespace-nowrap"
              >
                Explore All Festivals &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FESTIVAL_ARCHIVE.slice(0, 6).map((fest) => (
                <Link
                  key={fest.id}
                  to="/festivals"
                  className="p-4 bg-[#FFF9EF] border border-[#C6A15B]/50 rounded-sm hover:border-[#641E24] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-nav text-[#A85C42] uppercase tracking-wider">
                      {fest.solarApproximateMonth}
                    </div>
                    <h3 className="font-heading text-base font-bold text-[#641E24] mt-1">
                      {fest.name}
                    </h3>
                    <p className="text-xs font-body text-[#38271F]/85 mt-1.5 line-clamp-2">
                      {fest.historicalOrigin}
                    </p>
                  </div>
                  <div className="mt-3 text-xs font-nav font-medium text-[#641E24]">
                    Read Ritual &amp; Scriptural Study &rarr;
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10 & 11: SOCIAL CONTRIBUTIONS & WAVE CITY TEMPLE PROJECT */}
        <section className="border-t border-[#C6A15B]/45 pt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Social & Educational Activities */}
          <div className="bg-[#F6EFE2] border border-[#C6A15B]/55 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
              07 · Seva &amp; Community Welfare
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#38271F]">
              Social, Educational &amp; Cultural Contributions
            </h2>
            <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              Guided by the Vaishnava principle of <em>jive daya</em> (compassion for all living beings), ISKCON Ghaziabad conducts systematic <em>Bhagavad-gita</em> education, youth character-building seminars, children’s value education, distribution of Vedic literature, and sanctified vegetarian <em>prasadam</em> distribution in alignment with ISKCON’s global Food for Life heritage.
            </p>
            <div className="pt-2">
              <Link
                to="/social-contributions"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-nav font-semibold bg-[#641E24] text-[#FFF9EF] rounded-sm hover:bg-[#471318] transition-colors"
              >
                <span>Explore Community &amp; Educational Outreach</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Wave City Temple Development */}
          <div className="bg-[#F6EFE2] border border-[#C6A15B]/55 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              08 · Separate Institutional Expansion Project
            </div>
            <h2 className="font-heading text-2xl font-bold text-[#38271F]">
              ISKCON Wave City Temple Development
            </h2>
            <p className="font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              Distinct from the established 2007 Raj Nagar sanctuary, the ISKCON Wave City project represents a separate, larger-scale cultural and spiritual development along the NH-24 corridor in Ghaziabad—with land acquisition reported in 2012, Bhoomi Pujan reported in 2013, and construction commencement reported in 2020.
            </p>
            <div className="pt-2">
              <Link
                to="/wave-city-project"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-nav font-semibold bg-[#38271F] text-[#FFF9EF] rounded-sm hover:bg-[#641E24] transition-colors"
              >
                <span>Examine Wave City Project Milestones</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 12: VISUAL GALLERY PREVIEW */}
        <section className="border-t border-[#C6A15B]/45 pt-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                09 · Visual Heritage Archive
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
                Curated Architectural &amp; Iconographic Plates
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-nav font-semibold bg-[#641E24] text-[#FFF9EF] rounded-sm hover:bg-[#471318] transition-colors self-start"
            >
              <span>Open Full 12-Category Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[GALLERY_ITEMS[0], GALLERY_ITEMS[5], GALLERY_ITEMS[23]].map((item) => (
              <HeritageVisual
                key={item.id}
                theme={item.visualTheme}
                imageSrc={item.imageSrc}
                plateNumber={item.plateNumber}
                title={item.title}
                caption={item.caption}
                provenanceNote={item.provenanceLabel}
              />
            ))}
          </div>
        </section>

        {/* SECTION 13 & 14: VISITOR INFORMATION & INSTITUTIONAL ANNOUNCEMENTS */}
        <section className="border-t border-[#C6A15B]/45 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Visitor Information Box (7 cols) */}
          <div className="lg:col-span-7 bg-[#641E24] text-[#FFF9EF] p-6 sm:p-8 rounded-sm border border-[#C6A15B] space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#DFC38A]">
              10 · Pilgrim &amp; Visitor Information
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFF9EF]">
              Plan Your Visit to Sri Sri Radha Madan Mohan Mandir
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm font-body text-[#E8D8BD]">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-nav font-semibold text-[#DFC38A]">
                  <MapPin className="w-4 h-4" />
                  <span>Sanctuary Address</span>
                </div>
                <p>
                  R-11/35, Sector 11, Raj Nagar, Ghaziabad, Uttar Pradesh 201002, India
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-nav font-semibold text-[#DFC38A]">
                  <Clock className="w-4 h-4" />
                  <span>Published Visiting Hours</span>
                </div>
                <p>
                  Morning: 4:30 AM – 1:00 PM
                  <br />
                  Evening: 4:30 PM – 8:30 PM
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/visit"
                className="px-4 py-2.5 text-xs font-nav font-semibold bg-[#C6A15B] text-[#38271F] rounded-sm hover:bg-[#DFC38A] transition-colors"
              >
                Directions, Etiquette &amp; Map
              </Link>
              <Link
                to="/contact"
                className="px-4 py-2.5 text-xs font-nav font-medium border border-[#C6A15B] text-[#FFF9EF] rounded-sm hover:bg-[#471318] transition-colors"
              >
                Contact Temple Secretariat
              </Link>
            </div>
          </div>

          {/* Institutional Notices & Announcements (5 cols) */}
          <div className="lg:col-span-5 bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              11 · Institutional Bulletin &amp; Notices
            </div>
            <h2 className="font-heading text-xl font-bold text-[#641E24]">
              Current Liturgical &amp; Archival Notices
            </h2>
            <ul className="space-y-3.5 text-xs sm:text-sm font-body text-[#38271F] divide-y divide-[#C6A15B]/30">
              <li className="pt-2 first:pt-0">
                <strong className="font-nav text-xs text-[#641E24] block">
                  Daily Discourse Schedule (Morning &amp; Evening)
                </strong>
                Srimad Bhagavatam classes convene daily at 8:00 AM and Bhagavad-gita lectures at 7:30 PM following Gaura Aarti in the main Raj Nagar temple hall.
              </li>
              <li className="pt-3">
                <strong className="font-nav text-xs text-[#641E24] block">
                  Distinction Between Raj Nagar &amp; Wave City Locations
                </strong>
                All daily worship, public darshan, and festival programmes take place at the established Sector 11, Raj Nagar temple (inaugurated 2007). The Wave City site is a separate ongoing development project.
              </li>
              <li className="pt-3">
                <strong className="font-nav text-xs text-[#641E24] block">
                  Festival &amp; Ekadashi Calendar Verification
                </strong>
                Because Vaishnava tithis follow the solar-lunar Gaurabda calculation, visitors are encouraged to verify exact festival timings with the temple office (+91 92176 40062).
              </li>
            </ul>
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
