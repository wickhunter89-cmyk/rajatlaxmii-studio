import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Pooja Sharma",
    location: "Satara",
    role: "Bride",
    text: "Rajatlaxmii made my wedding day absolutely magical. The bridal makeup lasted through an entire day of ceremonies, photoshoots, and dancing! Every guest was asking who did my makeup. Highly recommended!",
    rating: 5,
    service: "Bridal Makeup",
  },
  {
    name: "Meghna Pawar",
    location: "Pune",
    role: "Bride",
    text: "Drove all the way from Pune and it was 100% worth it. The trial session was thorough, she listened to everything I wanted and gave me a look even better than I imagined. My photos look like they're from a magazine!",
    rating: 5,
    service: "Bridal + Pre-Bridal",
  },
  {
    name: "Nikita Jadhav",
    location: "Satara",
    role: "Client",
    text: "Got party makeup done for my cousin's sangeet. The HD finish was flawless and the glow lasted the whole evening. The studio atmosphere is so luxurious — you feel pampered from the moment you walk in.",
    rating: 5,
    service: "Party Makeup",
  },
  {
    name: "Rutuja Desai",
    location: "Karad",
    role: "Bride",
    text: "As a dark-skinned bride, I was nervous about whether the look would suit my complexion. Rajatlaxmii chose colours specifically for my skin tone and the result was breathtaking. I felt like a queen!",
    rating: 5,
    service: "Bridal Makeup",
  },
  {
    name: "Aishwarya Kulkarni",
    location: "Mumbai",
    role: "Model",
    text: "For a professional photoshoot, the airbrushed makeup was perfect — camera-ready, flawless, and lasted through multiple outfit changes. True professional expertise.",
    rating: 5,
    service: "HD Airbrush Makeup",
  },
  {
    name: "Swati Mane",
    location: "Kolhapur",
    role: "Bride",
    text: "The mehndi + reception look was stunning. She perfectly balanced a traditional jewellery look with a modern makeup style. Got so many compliments! Will definitely visit again for all events.",
    rating: 5,
    service: "Bridal Makeup",
  },
];

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      data-ocid="reviews.section"
      className="relative py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #E8DCC8 0%, #F5F1E8 50%, #EDE3D0 100%)",
      }}
    >
      {/* Orbs */}
      <div
        className="orb animate-float-slow"
        style={{
          width: 400,
          height: 400,
          background: "#D4AF8F",
          opacity: 0.1,
          top: "0%",
          right: "-8%",
        }}
      />
      <div
        className="orb"
        style={{
          width: 350,
          height: 350,
          background: "#C4956A",
          opacity: 0.07,
          bottom: "10%",
          left: "-5%",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6">
            <Star className="w-4 h-4 text-[#C4956A] fill-current" />
            <span className="text-[#5C3D2E] text-xs tracking-widest uppercase font-body">
              Client Love
            </span>
            <Star className="w-4 h-4 text-[#C4956A] fill-current" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Stories of
            <br />
            <span className="text-gradient-gold italic">Transformation</span>
          </h2>
          <hr className="luxury-divider w-32 mx-auto mb-6" />

          {/* Overall rating */}
          <div className="inline-flex items-center gap-3 glass-card glow-soft px-6 py-3 rounded-full">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className="w-4 h-4 fill-[#C4956A] text-[#C4956A]"
                />
              ))}
            </div>
            <span className="text-[#3E2723] font-bold font-body">5.0</span>
            <span className="text-[#5C3D2E]/60 text-sm font-body">
              · 200+ Happy Clients
            </span>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              data-ocid={`reviews.item.${i + 1}`}
              className="group glass-card glow-warm card-hover rounded-3xl p-8 relative"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 opacity-15 text-[#C4956A]" />

              {/* Floating dot */}
              <div
                className="absolute -top-2 -left-2 w-4 h-4 rounded-full animate-float"
                style={{
                  background: "linear-gradient(135deg, #D4AF8F, #C4956A)",
                  animationDelay: `${i * 0.5}s`,
                }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].slice(0, review.rating).map((n) => (
                  <Star
                    key={n}
                    className="w-4 h-4 fill-[#C4956A] text-[#C4956A]"
                  />
                ))}
              </div>

              <blockquote className="text-[#5C3D2E]/80 text-sm leading-relaxed mb-6 font-body italic">
                "{review.text}"
              </blockquote>

              <hr className="luxury-divider-sm mb-4" />

              <div className="flex items-center justify-between">
                <div>
                  <div
                    className="font-bold text-[#3E2723] text-sm"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {review.name}
                  </div>
                  <div className="text-[#8B7355]/70 text-xs font-body">
                    {review.location} · {review.role}
                  </div>
                </div>
                <span
                  className="px-2 py-1 rounded-full text-xs font-body"
                  style={{
                    background: "rgba(196,149,106,0.15)",
                    color: "#8B7355",
                    border: "1px solid rgba(196,149,106,0.2)",
                  }}
                >
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
