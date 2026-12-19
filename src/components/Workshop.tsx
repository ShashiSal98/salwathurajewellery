import { useState, useMemo } from "react";
import {
  MapPin,
  Clock,
  Users,
  Coffee,
  Gem,
  Check,
  Sparkles,
} from "lucide-react";
import { WHATSAPP_BASE_URL } from "../utils/whatsapp";

const workshopImages = [
  "/assets/images/ws1.jpg",
  "/assets/images/ws3.jpg",
  "/assets/images/ws2.jpg",
];

type GroupTier = "solo" | "small" | "team" | "large";

const SESSIONS = [
  {
    id: "morning",
    label: "Morning Session",
    time: "9:00 AM – 11:00 AM (2 Hrs)",
    silver: "5g",
    project: "1 simple band ring, toe ring, or tiny pendant",
    prices: { solo: 45, small: 35, team: 31, large: 29 },
  },
  {
    id: "afternoon",
    label: "Afternoon Session",
    time: "1:00 PM – 3:00 PM (2 Hrs)",
    silver: "5g",
    project: "1 simple band ring, toe ring, or tiny pendant",
    prices: { solo: 45, small: 35, team: 31, large: 29 },
  },
  {
    id: "evening",
    label: "Evening Session",
    time: "4:00 PM – 6:00 PM (2 Hrs)",
    silver: "5g",
    project: "1 simple band ring, toe ring, or tiny pendant",
    prices: { solo: 45, small: 35, team: 31, large: 29 },
  },
  {
    id: "half-day",
    label: "Half Day Session",
    time: "4 Hours (Morning or Afternoon)",
    silver: "10g",
    project: "1 textured/wide ring, simple bangle, or pair of earrings",
    prices: { solo: 75, small: 60, team: 54, large: 50 },
  },
  {
    id: "full-day",
    label: "Full Day Session",
    time: "7–8 Hours",
    silver: "20g",
    project: "Matching ring + pendant/earrings set, or heavy statement ring",
    prices: { solo: 135, small: 110, team: 99, large: 93 },
  },
];

const REFRESHMENTS = [
  { id: "none", label: "Workshop Only (No Food/Drink)", standard: 0, team: 0 },
  { id: "tea", label: "Plain Tea Only (Ceylon Tea)", standard: 2, team: 1.5 },
  { id: "coffee", label: "Coffee Only (Brewed/Iced)", standard: 3, team: 2.5 },
  { id: "soft", label: "Soft Drinks Only", standard: 3, team: 2.5 },
  {
    id: "snacks",
    label: "Snacks + Drink (Short eats, fruit & beverage)",
    standard: 7,
    team: 6,
  },
  {
    id: "lunch",
    label: "Full Lunch + Drink (Rice & curry / Western)",
    standard: 15,
    team: 13,
  },
];

const GEMSTONES = [
  { id: "none", label: "No Stone (Pure Silver)", priceLabel: "+$0", min: 0, max: 0 },
  { id: "basic", label: "Small Semi-Precious (3–5mm)", priceLabel: "+$10 – $20", min: 10, max: 20 },
  { id: "moonstone", label: "Ceylon Moonstone / Medium (6–8mm)", priceLabel: "+$20 – $35", min: 20, max: 35 },
  { id: "premium", label: "Premium Stone (Aquamarine, Tourmaline)", priceLabel: "+$35 – $60+", min: 35, max: 60 },
  { id: "own", label: "Customer's Own Stone (Setting Fee)", priceLabel: "+$10", min: 10, max: 10 },
];

const formatRange = (min: number, max: number, plus = false) => {
  if (min === max) return `$${min.toFixed(2)}`;
  return `$${min.toFixed(2)} – $${max.toFixed(2)}${plus ? "+" : ""}`;
};

export function Workshop() {
  const [selectedSessionId, setSelectedSessionId] = useState("half-day");
  const [guests, setGuests] = useState(2);
  const [refreshmentId, setRefreshmentId] = useState("snacks");
  const [stoneId, setStoneId] = useState("none");

  const groupTier: GroupTier = useMemo(() => {
    if (guests === 1) return "solo";
    if (guests <= 3) return "small";
    if (guests <= 6) return "team";
    return "large";
  }, [guests]);

  const isTeamRate = guests >= 4;

  const session = SESSIONS.find((s) => s.id === selectedSessionId) || SESSIONS[3];
  const refreshment =
    REFRESHMENTS.find((r) => r.id === refreshmentId) || REFRESHMENTS[0];
  const stone = GEMSTONES.find((g) => g.id === stoneId) || GEMSTONES[0];

  const basePerPerson = session.prices[groupTier];
  const foodPerPerson = isTeamRate ? refreshment.team : refreshment.standard;

  const perPersonMin = basePerPerson + foodPerPerson + stone.min;
  const perPersonMax = basePerPerson + foodPerPerson + stone.max;
  const groupTotalMin = perPersonMin * guests;
  const groupTotalMax = perPersonMax * guests;

  const isPremiumPlus = stone.id === "premium";
  const groupTotalDisplay = formatRange(groupTotalMin, groupTotalMax, isPremiumPlus);
  const perPersonDisplay = formatRange(perPersonMin, perPersonMax, isPremiumPlus);

  const whatsappMessage = `Hi Salwathura Jewellery! I'd like to book the Silver Jewellery Workshop:
• Session: ${session.label} - ${session.time} (${session.silver} 925 silver included)
• Guests: ${guests} ${guests === 1 ? "person" : "people"}
• Refreshments: ${refreshment.label}
• Gemstone option: ${stone.label} (${stone.priceLabel})
• Estimated Total: ${groupTotalDisplay} USD (${perPersonDisplay}/person)`;

  const whatsappLink = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section
      id="workshops"
      className="py-20 bg-gradient-to-b from-black/90 to-gray-500/60"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-playfair text-white font-semibold mb-3">
            Silver Jewellery Workshop
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Learn to craft beautiful 925 sterling silver pieces in a hands-on
            workshop led by our master silversmiths. Suitable for beginners and
            enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-3 gap-3">
              {workshopImages.map((src, i) => (
                <div
                  key={i}
                  className="h-40 overflow-hidden rounded-xl border border-white/10 shadow-lg"
                >
                  <img
                    src={src}
                    alt={`workshop-${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="bg-white/3 p-6 rounded-2xl border border-white/6">
              <h3 className="text-xl font-semibold text-white mb-3">
                What you'll learn
              </h3>
              <ul className="list-disc pl-5 text-white/80 space-y-2">
                <li>Introduction to 925 sterling silver and tools</li>
                <li>Basic silversmithing techniques: sawing, filing, soldering</li>
                <li>Finishing: polishing, texturing, and patination</li>
                <li>Create your own ring, pendant, bangle, or earrings to take home</li>
              </ul>
            </div>

            {/* Interactive Package Table */}
            <div className="bg-white/3 p-6 rounded-2xl border border-white/6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold-400" />
                  Workshop Packages (USD)
                </h3>
                <span className="text-xs text-white/60">
                  925 silver &amp; tools included
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-white/60">
                      <th className="py-3 pr-3 font-medium">Session</th>
                      <th className="py-3 px-2 font-medium">Silver</th>
                      <th className="py-3 px-2 font-medium">Solo</th>
                      <th className="py-3 px-2 font-medium">2–3</th>
                      <th className="py-3 px-2 font-medium">4–6</th>
                      <th className="py-3 pl-2 font-medium">7+</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-white/85">
                    {SESSIONS.map((item) => {
                      const active = item.id === selectedSessionId;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedSessionId(item.id)}
                          className={`cursor-pointer transition-colors ${
                            active ? "bg-gold-400/15" : "hover:bg-white/5"
                          }`}
                        >
                          <td className="py-3 pr-3">
                            <div className="font-semibold text-white">
                              {item.label}
                            </div>
                            <div className="text-xs text-gold-400/80">
                              {item.time}
                            </div>
                            <div className="text-xs text-white/60">
                              {item.project}
                            </div>
                          </td>
                          <td className="py-3 px-2 font-medium text-gold-400">
                            {item.silver}
                          </td>
                          <td className="py-3 px-2">${item.prices.solo}</td>
                          <td className="py-3 px-2">${item.prices.small}</td>
                          <td className="py-3 px-2">${item.prices.team}</td>
                          <td className="py-3 pl-2">${item.prices.large}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-white/55 mt-3">
                * Extra 925 sterling silver beyond the package limit is weighed
                and charged at <strong className="text-white/80">$3/gram</strong>.
                Drinking water is complimentary for all sessions.
              </p>
            </div>

            {/* Refreshments & Gemstones Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/3 p-6 rounded-2xl border border-white/6">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Coffee className="w-5 h-5 text-gold-400" />
                  Refreshments &amp; Meals
                </h3>
                <div className="space-y-2">
                  {REFRESHMENTS.map((r) => {
                    const active = r.id === refreshmentId;
                    const price = isTeamRate ? r.team : r.standard;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRefreshmentId(r.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border text-sm flex items-center justify-between gap-2 transition-colors ${
                          active
                            ? "border-gold-400 bg-gold-400/15 text-white"
                            : "border-white/10 bg-white/5 text-white/80 hover:border-white/25"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {active && <Check className="w-4 h-4 text-gold-400 shrink-0" />}
                          <span>{r.label}</span>
                        </span>
                        <span className="font-semibold text-gold-400 shrink-0">
                          {price === 0 ? "Free" : `+$${price}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {isTeamRate && (
                  <p className="text-xs text-gold-400/90 mt-2">
                    Team discount (4+ guests) applied to refreshments.
                  </p>
                )}
              </div>

              <div className="bg-white/3 p-6 rounded-2xl border border-white/6">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Gem className="w-5 h-5 text-gold-400" />
                  Optional Gemstones
                </h3>
                <div className="space-y-2">
                  {GEMSTONES.map((g) => {
                    const active = g.id === stoneId;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setStoneId(g.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border text-sm flex items-center justify-between gap-2 transition-colors ${
                          active
                            ? "border-gold-400 bg-gold-400/15 text-white"
                            : "border-white/10 bg-white/5 text-white/80 hover:border-white/25"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {active && <Check className="w-4 h-4 text-gold-400 shrink-0" />}
                          <span>{g.label}</span>
                        </span>
                        <span className="font-semibold text-gold-400 shrink-0">
                          {g.priceLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-white/55 mt-3">
                  * Final stone price depends on the exact stone chosen from our
                  workshop tray on-site.
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar / Booking Calculator */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="p-6 bg-gradient-to-r from-gold-400/5 to-white/3 rounded-2xl border border-gold-400/10">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-gold-400" />
                <div className="text-white/90">Selected Session</div>
              </div>
              <div className="text-white font-semibold">{session.label}</div>
              <div className="text-xs text-white/60 mt-1">
                {session.time} • {session.silver} silver included
              </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-gold-400/5 to-white/3 rounded-2xl border border-gold-400/10">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-5 h-5 text-gold-400" />
                <div className="text-white/90">Location</div>
              </div>
              <div className="text-white font-semibold">
                Salwathura Jewellery, Galle
              </div>
            </div>

            <div className="p-6 bg-white/6 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <label className="text-white/90 text-sm flex items-center gap-2">
                  <Users className="w-4 h-4 text-gold-400" />
                  Guests
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-8 h-8 rounded-full border border-white/20 text-white hover:bg-white/10"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-white font-semibold">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    className="w-8 h-8 rounded-full border border-white/20 text-white hover:bg-white/10"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-center border-t border-white/10 pt-4">
                <div className="text-xs uppercase tracking-wider text-white/60 mb-1">
                  Estimated Total ({guests} {guests === 1 ? "Guest" : "Guests"})
                </div>
                <div className="text-2xl font-playfair text-white font-semibold">
                  {groupTotalDisplay} USD
                </div>
                <div className="text-xs text-white/70 mt-1">
                  {perPersonDisplay} per person
                </div>
                {guests >= 4 && (
                  <div className="text-xs text-gold-400 mt-2">
                    25–30% advance deposit required for teams of 4+
                  </div>
                )}
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                className="mt-5 inline-block w-full text-center bg-gold-400 text-dark-brown py-3 rounded-full font-montserrat uppercase tracking-widest text-sm shadow-md hover:scale-105 transition-transform"
                rel="noopener noreferrer"
              >
                Book via WhatsApp
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-12 bg-white/3 p-6 rounded-2xl border border-white/6">
          <h3 className="text-xl font-semibold text-white mb-3">
            Workshop Outline
          </h3>
          <p className="text-white/80">
            We begin with an introduction to materials and safety, followed by
            demonstrations and step-by-step practice. Each participant will be
            guided to complete a wearable 925 sterling silver piece during the
            session. Tools, safety gear, and the included silver weight are
            provided.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Workshop;