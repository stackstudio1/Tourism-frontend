import React from 'react';
import { Link } from 'react-router-dom';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const SocialContributions: React.FC = () => {
  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="COMPASSIONATE SEVA, VEDIC EDUCATION & COMMUNITY WELFARE"
        title="Serving Society Through Spiritual Values"
        subtitle="An overview of ISKCON Ghaziabad’s contributions to community life—spanning systematic Bhagavad-gita education, youth mentorship, sanctified prasadam distribution, spiritual literature, and ethical welfare rooted in the Vaishnava philosophy of Seva."
        sanskritEpigraph="यज्ञशिष्टाशिनः सन्तो मुच्यन्ते सर्वकिल्बिषैः ॥"
        epigraphTranslation="The devotees of the Lord are released from all kinds of sins because they partake of food which is offered first for sacrifice. — Bhagavad-gita 3.13"
        metadataItems={[
          'Vedic Scriptural Education',
          'Youth Character & Ethics',
          'Sanctified Prasadam & Literature',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* THE PHILOSOPHY OF SEVA IN VAISHNAVA TRADITION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              Theology of Social Responsibility · Jive Daya
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
              The Importance of Seva in Vaishnava Philosophy
            </h2>
            <p className="font-body text-base text-[#38271F] leading-relaxed drop-cap">
              In Gaudiya Vaishnava philosophy, social service is never divorced from spiritual vision. Sri Chaitanya Mahaprabhu taught three integrated principles: <em>ruchi</em> (spiritual taste for the Holy Name), <em>jive daya</em> (active compassion toward all living beings), and <em>vaishnava-seva</em> (service to the community of devotees). Because every living entity is recognized as an eternal spiritual spark, part and parcel of Sri Krishna (<em>mamaivamsho jiva-loke</em>, Bhagavad-gita 15.7), authentic devotion naturally manifests as genuine care for the physical, intellectual, moral, and spiritual well-being of society.
            </p>
            <p className="font-body text-base text-[#38271F] leading-relaxed">
              Srila Prabhupada often illustrated this synthesis through the analogy of watering the root of a tree: by serving the Supreme Lord at the center and simultaneously distributing knowledge (<em>jnana-daan</em>) and sanctified food (<em>anna-daan</em>) to society, both the root and every branch of the human family are nourished.
            </p>
          </div>

          <div className="lg:col-span-5">
            <HeritageVisual
              theme="prasadam-seva"
              imageSrc="/assets/iskcon/gzb-cloud-banner-1.webp"
              plateNumber="SEVA ARCHIVE PLATE I"
              title="ISKCON Prasadam Hall & Sanctified Food Distribution"
              caption="ISKCON devotees serving freshly prepared sanctified vegetarian prasadam on banana leaves outside the ISKCON Prasadam Hall."
              provenanceNote="Official ISKCON Ghaziabad Seva Archive"
            />
          </div>
        </section>

        {/* FOUR MANDATORY FEATURE SECTIONS */}
        <section className="space-y-12 border-t border-[#C6A15B]/45 pt-14">
          {/* Feature 1: Education Through the Bhagavad Gita */}
          <article className="bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-10 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#C6A15B]/35 pb-4 lg:pb-0 lg:pr-6">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Pillar I · Spiritual &amp; Ethical Literacy
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#641E24] mt-1">
                Education Through the Bhagavad Gita
              </h2>
              <p className="text-xs font-body italic text-[#38271F]/75 mt-2">
                Daily discourses, structured study modules, and children’s value education in Raj Nagar.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-3.5 font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              <p>
                From its inception in 2007, Sri Sri Radha Madan Mohan Mandir in Raj Nagar has functioned as an open educational center for the study of Vedic literature. Every morning at 8:00 AM (<em>Srimad Bhagavatam</em>) and every evening at 7:30 PM (<em>Bhagavad-gita</em>), public lectures are delivered in the temple hall free of charge.
              </p>
              <p>
                Beyond daily lectures, the temple organizes structured <em>Bhagavad-gita</em> study courses for adult householders, weekend spiritual and cultural classes for school children (teaching Sanskrit sloka recitation, moral stories from the <em>Puranas</em>, and respect for parents and teachers), and annual Gita Jayanti educational initiatives across Ghaziabad.
              </p>
            </div>
          </article>

          {/* Feature 2: Empowering the Younger Generation */}
          <article className="bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-10 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#C6A15B]/35 pb-4 lg:pb-0 lg:pr-6">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Pillar II · Youth Mentorship
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#641E24] mt-1">
                Empowering the Younger Generation
              </h2>
              <p className="text-xs font-body italic text-[#38271F]/75 mt-2">
                Character formation, stress resilience, and ethical leadership for college students and young professionals.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-3.5 font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              <p>
                Ghaziabad is one of northern India’s major hubs of engineering, management, and higher education, home to numerous technical institutes and universities along the NH-24 and Meerut Road corridors. Recognizing the pressures faced by modern students—academic anxiety, digital distraction, substance addiction, and loss of purpose—ISKCON’s youth outreach engages young men and women in constructive spiritual dialogue.
              </p>
              <p>
                Through youth seminars, personality development workshops based on the <em>Bhagavad-gita</em>, musical kirtan training, and mentorship circles, students cultivate self-discipline, clarity of mind, ethical integrity, and a service-oriented outlook on their careers.
              </p>
            </div>
          </article>

          {/* Feature 3: Food as an Expression of Compassion */}
          <article className="bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-10 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#C6A15B]/35 pb-4 lg:pb-0 lg:pr-6">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Pillar III · Anna-Daan &amp; Prasadam
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#641E24] mt-1">
                Food as an Expression of Compassion
              </h2>
              <p className="text-xs font-body italic text-[#38271F]/75 mt-2">
                The sacred tradition of Prasadam distribution and the global ISKCON Food for Life ethos.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-3.5 font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              <p>
                In 1974, while observing village children in Mayapur, Srila Prabhupada issued a famous directive that no one within a ten-mile radius of an ISKCON temple should go hungry—a mandate that gave birth to the global <strong>ISKCON Food for Life</strong> movement, now the world’s largest vegetarian food relief tradition.
              </p>
              <p>
                At ISKCON Sri Sri Radha Madan Mohan Mandir, Ghaziabad, the distribution of sanctified vegetarian meals (<em>prasadam</em>) is a central expression of temple hospitality during Sunday love feasts, major festivals such as Janmashtami, Ratha Yatra, and Govardhan Puja, and community welfare initiatives.
              </p>
            </div>
          </article>

          {/* Feature 4: Devotional Service and Community Participation */}
          <article className="bg-[#FFF9EF] border border-[#C6A15B]/60 p-6 sm:p-10 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#C6A15B]/35 pb-4 lg:pb-0 lg:pr-6">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Pillar IV · Congregational Seva
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#641E24] mt-1">
                Devotional Service and Community Participation
              </h2>
              <p className="text-xs font-body italic text-[#38271F]/75 mt-2">
                Book distribution (Brhad-Mridanga), volunteer opportunities, and cultural preservation.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-3.5 font-body text-sm sm:text-base text-[#38271F] leading-relaxed">
              <p>
                A living temple thrives through the voluntary participation of its congregation. Citizens of Ghaziabad participate in a wide spectrum of <em>seva</em> (devotional service): stringing fresh flower garlands for the Deities, assisting in kitchen preparation and festival crowd coordination, maintaining temple cleanliness, and participating in the distribution of spiritual literature published by the Bhaktivedanta Book Trust (which Srila Bhaktisiddhanta Sarasvati Thakura termed the <em>Brhad-Mridanga</em>, the &ldquo;great drum&rdquo; whose sound reaches across distances).
              </p>
            </div>
          </article>

          {/* Visual Seva Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <HeritageVisual
              theme="kirtan-ararti"
              imageSrc="/assets/iskcon/gzb-glimpse-2.webp"
              plateNumber="SEVA PLATE II · GITA EDUCATION"
              title="Systematic Bhagavad-gita Study & Discourse"
              caption="Daily morning and evening Vedic scriptural study at ISKCON Ghaziabad."
              provenanceNote="Official ISKCON Ghaziabad Archive"
            />
            <HeritageVisual
              theme="prasadam-seva"
              imageSrc="/assets/iskcon/gzb-annadaan-distribution.webp"
              plateNumber="SEVA PLATE III · ANNA-DAAN"
              title="ISKCON Food Relief Community Distribution"
              caption="Distribution of hot sanctified vegetarian meals to the community."
              provenanceNote="Official ISKCON Ghaziabad Archive"
            />
            <HeritageVisual
              theme="prasadam-seva"
              imageSrc="/assets/iskcon/wavecity-why-2.png"
              plateNumber="SEVA PLATE IV · VAISHNAVA SEVA"
              title="Congregational Prasadam Fellowship"
              caption="Devotees and brahmacharis honoring sanctified prasadam together in the temple hall."
              provenanceNote="Official ISKCON Wave City / Ghaziabad Archive"
            />
          </div>
        </section>

        {/* DISTINGUISHING GLOBAL ISKCON INITIATIVES FROM LOCAL GHAZIABAD ACTIVITIES */}
        <section className="bg-[#F6EFE2] border-2 border-[#C6A15B] p-6 sm:p-8 rounded-sm space-y-6">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
              Institutional &amp; Historical Clarity
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#38271F] mt-1">
              Distinguishing Global ISKCON Initiatives &amp; Local Ghaziabad Sanctuary Activities
            </h2>
            <p className="text-xs sm:text-sm font-body text-[#38271F]/85 mt-1">
              In keeping with historical documentation accuracy, the table below distinguishes the international programs of the wider ISKCON movement from the ongoing congregational activities at the Raj Nagar, Ghaziabad temple, without inventing unverified local beneficiary figures.
            </p>
          </div>

          <div className="bg-[#FFF9EF] border border-[#C6A15B]/50 rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#641E24] text-[#FFF9EF] text-xs font-nav uppercase tracking-wider">
                  <th className="py-3 px-4">Service Domain</th>
                  <th className="py-3 px-4">Global ISKCON Framework</th>
                  <th className="py-3 px-4">ISKCON Ghaziabad (Raj Nagar) Expression</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6A15B]/30 text-xs sm:text-sm font-body">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#641E24]">Scriptural Publishing</td>
                  <td className="py-3.5 px-4">Bhaktivedanta Book Trust (BBT), established 1972 by Srila Prabhupada.</td>
                  <td className="py-3.5 px-4">Temple bookstall, annual December Gita Marathon distribution, and daily lectures at 8:00 AM &amp; 7:30 PM.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#641E24]">Sanctified Food Relief</td>
                  <td className="py-3.5 px-4">ISKCON Food for Life (inspired by Srila Prabhupada in 1974).</td>
                  <td className="py-3.5 px-4">Regular temple prasadam distribution, Sunday feasts, and large-scale festival maha-prasadam service.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-[#641E24]">Youth &amp; Family Education</td>
                  <td className="py-3.5 px-4">Global Vaishnava educational curricula, Nama-Hatta, and youth forums.</td>
                  <td className="py-3.5 px-4">Local Ghaziabad youth guidance sessions, congregational study groups, and children’s cultural classes.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
