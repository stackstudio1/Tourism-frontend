import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Navigation, Calendar, Home as HomeIcon, Camera } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { HeritageVisual } from '../components/HeritageVisual';
import { DAILY_WORSHIP_SCHEDULE, VISITING_HOURS_SUMMARY } from '../data/worshipSchedule';
import { SourcesCitationBlock } from '../components/SourcesCitationBlock';

export const Visit: React.FC = () => {
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=ISKCON+Temple+R-11%2F35+Sector+11+Raj+Nagar+Ghaziabad+Uttar+Pradesh+201002';

  const embedMapUrl =
    'https://maps.google.com/maps?q=ISKCON%20Temple%20Sector%2011%20Raj%20Nagar%20Ghaziabad%20201002&t=&z=15&ie=UTF8&iwloc=&output=embed';

  return (
    <div className="manuscript-bg">
      <PageSEO />
      <PageHeader
        kicker="PILGRIM & VISITOR HANDBOOK · SECTOR 11, RAJ NAGAR"
        title="Plan Your Spiritual Visit to ISKCON Ghaziabad"
        subtitle="Essential visitor guidance for Sri Sri Radha Madan Mohan Mandir at R-11/35, Sector 11, Raj Nagar, Ghaziabad—including published morning and evening darshan hours, transport routes, temple etiquette, guesthouse information, and interactive map directions."
        metadataItems={[
          'Morning: 4:30 AM – 1:00 PM',
          'Evening: 4:30 PM – 8:30 PM',
          'Sector 11, Raj Nagar, Ghaziabad 201002',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {/* TOP SUMMARY CARDS & MANDATORY ACTION BUTTONS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 bg-[#FFF9EF] border-2 border-[#C6A15B] p-6 sm:p-8 rounded-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
                Verified Sanctuary Location &amp; Hours
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24]">
                Sri Sri Radha Madan Mohan Mandir
              </h2>

              <dl className="space-y-4 text-sm sm:text-base font-body text-[#38271F] pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#641E24] shrink-0 mt-1" />
                  <div>
                    <dt className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                      Verified Postal Address:
                    </dt>
                    <dd className="mt-0.5 font-medium">
                      R-11/35, Sector 11, Raj Nagar, Ghaziabad, Uttar Pradesh 201002, India
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#641E24] shrink-0 mt-1" />
                  <div>
                    <dt className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                      Published Visiting &amp; Darshan Hours:
                    </dt>
                    <dd className="mt-0.5 space-y-1 tabular-nums">
                      <div><strong>Morning Session:</strong> {VISITING_HOURS_SUMMARY.morningSession}</div>
                      <div className="text-xs text-[#38271F]/75">
                        ({VISITING_HOURS_SUMMARY.afternoonClosure})
                      </div>
                      <div><strong>Evening Session:</strong> {VISITING_HOURS_SUMMARY.eveningSession}</div>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#641E24] shrink-0 mt-1" />
                  <div>
                    <dt className="font-nav text-xs font-semibold uppercase tracking-wider text-[#641E24]">
                      Published Contact Number:
                    </dt>
                    <dd className="mt-0.5">
                      <a href="tel:+919217640062" className="text-[#641E24] font-semibold underline">
                        +91 92176 40062
                      </a>{' '}
                      <span className="text-xs text-[#38271F]/70">(Subject to current verification)</span>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Mandatory Primary Buttons */}
            <div className="pt-4 border-t border-[#C6A15B]/35 flex flex-wrap items-center gap-3.5">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-nav font-semibold bg-[#641E24] text-[#FFF9EF] hover:bg-[#471318] rounded-sm transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#C6A15B]" />
                <span>Get Directions</span>
              </a>

              <Link
                to="/daily-worship"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-nav font-semibold bg-[#C6A15B] text-[#38271F] hover:bg-[#DFC38A] rounded-sm transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>View Daily Aarti Schedule</span>
              </Link>
            </div>
          </div>

          {/* Embedded Interactive Google Map */}
          <div className="lg:col-span-6 bg-[#F6EFE2] border-2 border-[#C6A15B] rounded-sm overflow-hidden flex flex-col">
            <div className="bg-[#38271F] text-[#FFF9EF] px-5 py-3 flex items-center justify-between text-xs font-nav">
              <span>Interactive Location Map · Sector 11, Raj Nagar, Ghaziabad</span>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFC38A] hover:underline"
              >
                Open Full Map &rarr;
              </a>
            </div>
            <div className="flex-1 min-h-[340px] w-full bg-[#E8D8BD]">
              <iframe
                title="ISKCON Sri Sri Radha Madan Mohan Mandir, Sector 11, Raj Nagar, Ghaziabad Map"
                src={embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* DOCUMENTARY SANCTUARY EXTERIOR & DEITY DARSHAN PREVIEW */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <HeritageVisual
            theme="sandstone-facade"
            imageSrc="/assets/iskcon/gzb-altar-darshan.webp"
            plateNumber="PILGRIM LANDMARK · SECTOR 11, RAJ NAGAR"
            title="Exterior View of ISKCON Sri Sri Radha Madan Mohan Mandir, Raj Nagar"
            caption="Main entrance and four-storey Pink Jaipur sandstone facade at R-11/35, Sector 11, Raj Nagar, Ghaziabad, showing the carved Founder-Acharya inscription and Seven Purposes of ISKCON plaque."
            provenanceNote="Official ISKCON Ghaziabad Photograph"
          />
          <HeritageVisual
            theme="radha-madan-mohan"
            imageSrc="/assets/iskcon/gzb-deities-main.webp"
            plateNumber="SANCTUM DARSHAN · RAJ NAGAR"
            title="Presiding Deities: Sri Sri Radha Madan Mohan"
            caption="Darshan of Sri Sri Radha Madan Mohan at ISKCON Ghaziabad (Open daily 4:30 AM – 1:00 PM & 4:30 PM – 8:30 PM)."
            provenanceNote="Official ISKCON Ghaziabad Deity Photograph"
          />
        </section>

        {/* HOW TO REACH THE TEMPLE & REGIONAL CONNECTIVITY */}
        <section className="border-t border-[#C6A15B]/45 pt-14 space-y-8">
          <div>
            <div className="text-xs font-nav uppercase tracking-widest text-[#A85C42] font-semibold">
              01 · Transit &amp; Approach Guide
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#641E24] mt-1">
              How to Reach Sector 11, Raj Nagar, Ghaziabad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 rounded-sm space-y-2.5">
              <div className="text-xs font-nav uppercase tracking-wider text-[#641E24] font-semibold">
                By Road &amp; Highway
              </div>
              <h3 className="font-heading text-lg font-bold text-[#38271F]">
                Delhi–Meerut Road &amp; Elevated Corridor
              </h3>
              <p className="text-sm font-body text-[#38271F] leading-relaxed">
                Sector 11, Raj Nagar is centrally situated in Ghaziabad with direct approach via Hapur Road, Meerut Road, and the Hindon Elevated Road connecting from East Delhi and Indirapuram/Vasundhara. Local e-rickshaws, auto-rickshaws, and app-based cabs operate throughout Raj Nagar.
              </p>
            </div>

            <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 rounded-sm space-y-2.5">
              <div className="text-xs font-nav uppercase tracking-wider text-[#641E24] font-semibold">
                By Metro &amp; Rapid Rail (RRTS)
              </div>
              <h3 className="font-heading text-lg font-bold text-[#38271F]">
                Delhi Metro Red Line &amp; Namo Bharat Corridor
              </h3>
              <p className="text-sm font-body text-[#38271F] leading-relaxed">
                Visitors arriving from Delhi via the Delhi Metro Red Line can disembark at Shaheed Sthal (New Bus Adda) station in Ghaziabad, or utilize the Ghaziabad / Guldhar stations along the Delhi–Meerut RRTS corridor, followed by a short local auto or cab transfer into Sector 11, Raj Nagar.
              </p>
            </div>

            <div className="bg-[#FFF9EF] border border-[#C6A15B]/55 p-6 rounded-sm space-y-2.5">
              <div className="text-xs font-nav uppercase tracking-wider text-[#641E24] font-semibold">
                By Indian Railways
              </div>
              <h3 className="font-heading text-lg font-bold text-[#38271F]">
                Ghaziabad Junction (GZB) &amp; New Ghaziabad
              </h3>
              <p className="text-sm font-body text-[#38271F] leading-relaxed">
                Ghaziabad Junction is a major Northern Railway hub served by EMU/MEMU commuter trains and express services from New Delhi, Old Delhi, Meerut, and Aligarh. A shorter suburban halt is also located at New Ghaziabad station near Raj Nagar.
              </p>
            </div>
          </div>
        </section>

        {/* VISITOR ETIQUETTE, DRESS CODE, PHOTOGRAPHY & GUESTHOUSE */}
        <section className="border-t border-[#C6A15B]/45 pt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#F6EFE2] border border-[#C6A15B]/60 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
              02 · Sanctuary Etiquette &amp; Dress Recommendations
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              Maintaining a Sacred &amp; Contemplative Atmosphere
            </h3>
            <ul className="space-y-2.5 text-sm font-body text-[#38271F] leading-relaxed">
              <li>
                <strong>Modest Traditional Attire:</strong> Visitors are requested to wear clean, modest clothing suitable for a traditional Hindu place of worship (covering shoulders and knees). Traditional Indian attire (kurta-pajama, dhoti, saree, or salwar-kameez) is warmly welcomed.
              </li>
              <li>
                <strong>Footwear Deposit:</strong> All shoes and sandals must be removed and deposited at the complimentary shoe-keeping counter near the entrance prior to ascending into the marble temple hall.
              </li>
              <li>
                <strong>Sattvic Purity:</strong> Entry under the influence of alcohol or intoxicants, smoking, or bringing non-vegetarian food items, onion, or garlic onto the temple premises is strictly prohibited.
              </li>
              <li>
                <strong>Reverence in the Temple Hall:</strong> Please switch mobile phones to silent mode before entering the kirtan hall and avoid sitting with feet pointed directly toward the Deities or Srila Prabhupada’s vyasasana.
              </li>
            </ul>
          </div>

          <div className="bg-[#F6EFE2] border border-[#C6A15B]/60 p-6 sm:p-8 rounded-sm space-y-4">
            <div className="text-xs font-nav uppercase tracking-widest text-[#641E24] font-semibold">
              03 · Photography, Festivals &amp; 15-Room Guesthouse
            </div>
            <h3 className="font-heading text-xl font-bold text-[#38271F]">
              Practical Guidelines for Pilgrims
            </h3>
            <ul className="space-y-2.5 text-sm font-body text-[#38271F] leading-relaxed">
              <li>
                <strong>Photography Guidance:</strong> Photography of the exterior sandstone architecture and general courtyard is permitted unless restricted during crowd control. Inside the temple hall, visitors must respect posted sanctuary rules regarding direct flash photography of the altar and never obstruct other devotees’ darshan.
              </li>
              <li>
                <strong>Festival Visits:</strong> On major festivals (such as Sri Krishna Janmashtami, Radhashtami, and Gaura Purnima), heavy pedestrian footfall occurs in Sector 11, Raj Nagar. Visitors are advised to use public transport and allow extra time for security and shoe-counter queues.
              </li>
              <li>
                <strong>Fifteen-Room Guesthouse:</strong> As documented in the temple’s architectural record, the four-storey building includes a fifteen-room guesthouse. Availability, booking rules, and eligibility for visiting pilgrims are managed directly by the temple reception desk (+91 92176 40062).
              </li>
              <li>
                <strong>Accessibility Verification Note:</strong> Visitors requiring specific mobility assistance are encouraged to contact the temple office in advance so volunteers can assist at the entrance.
              </li>
            </ul>
          </div>
        </section>

        <SourcesCitationBlock />
      </div>
    </div>
  );
};
