import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { CalendarDays, Clock, Phone, Sparkles, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

const SERVICES = [
  "Bridal Makeup",
  "Party Makeup",
  "Pre-Bridal Consultation",
  "HD Airbrush Makeup",
  "Hair Styling",
  "Celebrity Makeup",
];

const inputClass =
  "w-full rounded-2xl px-5 py-3.5 text-sm font-body outline-none transition-smooth placeholder:text-[#8B7355]/50 focus:ring-2 focus:ring-[#C4956A]/40";
const inputStyle = {
  background: "rgba(245,241,232,0.7)",
  border: "1px solid rgba(212,175,143,0.35)",
  color: "#3E2723",
  backdropFilter: "blur(12px)",
};

export default function AppointmentSection() {
  const { actor, isFetching } = useActor(createActor);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.submitAppointment(
        name.trim(),
        phone.trim(),
        service,
        date,
        selectedTime,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      toast.success("Appointment booked! We'll confirm via WhatsApp shortly.", {
        duration: 5000,
      });
      setName("");
      setPhone("");
      setService("");
      setDate("");
      setSelectedTime("");
      setErrors({});
    },
    onError: (err: Error) => {
      toast.error(err.message || "Something went wrong. Please try again.");
    },
  });

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!phone.trim() || !/^[0-9+\-\s]{7,15}$/.test(phone.trim()))
      e.phone = "Enter a valid phone number";
    if (!service) e.service = "Please select a service";
    if (!date) e.date = "Please choose a date";
    if (!selectedTime) e.time = "Please select a time slot";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    mutation.mutate();
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <section
      id="appointment"
      data-ocid="appointment.section"
      className="relative overflow-hidden py-28"
      style={{
        background:
          "linear-gradient(180deg, #F5F1E8 0%, #EDE3D0 50%, #F5F1E8 100%)",
      }}
    >
      {/* Decorative orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 500,
          height: 500,
          background: "#D4AF8F",
          opacity: 0.1,
          top: "-10%",
          left: "-12%",
        }}
      />
      <div
        className="orb animate-float-slow"
        style={{
          width: 350,
          height: 350,
          background: "#C4956A",
          opacity: 0.08,
          bottom: "0%",
          right: "-8%",
        }}
      />
      {/* Spinning ring */}
      <div
        className="absolute animate-spin-slow pointer-events-none"
        style={{
          width: 700,
          height: 700,
          top: "50%",
          left: "50%",
          marginTop: -350,
          marginLeft: -350,
          border: "1px solid rgba(196,149,106,0.07)",
          borderRadius: "50%",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card glow-soft mb-6">
            <Sparkles className="w-4 h-4 text-[#C4956A]" />
            <span className="text-[#5C3D2E] text-xs tracking-widest uppercase font-body">
              Reserve Your Date
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5 text-[#3E2723] glow-text animate-shimmer-glow"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Book Your
            <br />
            <span className="text-gradient-gold italic">Appointment</span>
          </h2>
          <hr className="luxury-divider w-48 mx-auto mb-5" />
          <p className="text-[#5C3D2E]/70 max-w-xl mx-auto font-body text-base">
            Secure your transformation session with Satara's most sought-after
            makeup artist. Limited slots available every week.
          </p>
        </div>

        {/* Form card */}
        <div
          className="relative rounded-3xl p-8 md:p-12 glass-premium glow-gold"
          style={{
            background: "rgba(245,241,232,0.55)",
            border: "1px solid rgba(212,175,143,0.35)",
          }}
        >
          {/* Corner accent */}
          <div
            className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at top right, rgba(212,175,143,0.2) 0%, transparent 70%)",
              borderRadius: "0 1.5rem 0 100%",
            }}
          />

          <form
            data-ocid="appointment.form"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Name + Phone row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="appt-name"
                  className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-body text-[#5C3D2E]/70 mb-2"
                >
                  <User className="w-3.5 h-3.5" /> Full Name
                </label>
                <input
                  id="appt-name"
                  data-ocid="appointment.name_input"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                />
                {errors.name && (
                  <p
                    data-ocid="appointment.name_field_error"
                    className="text-xs mt-1.5 font-body glow-text"
                    style={{ color: "#C4956A" }}
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="appt-phone"
                  className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-body text-[#5C3D2E]/70 mb-2"
                >
                  <Phone className="w-3.5 h-3.5" /> Phone Number
                </label>
                <input
                  id="appt-phone"
                  data-ocid="appointment.phone_input"
                  type="tel"
                  placeholder="09011551965"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                />
                {errors.phone && (
                  <p
                    data-ocid="appointment.phone_field_error"
                    className="text-xs mt-1.5 font-body glow-text"
                    style={{ color: "#C4956A" }}
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Service dropdown */}
            <div>
              <label
                htmlFor="appt-service"
                className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-body text-[#5C3D2E]/70 mb-2"
              >
                <Sparkles className="w-3.5 h-3.5" /> Select Service
              </label>
              <select
                id="appt-service"
                data-ocid="appointment.service_select"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={`${inputClass} cursor-pointer`}
                style={inputStyle}
              >
                <option value="" disabled>
                  Choose your service...
                </option>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p
                  data-ocid="appointment.service_field_error"
                  className="text-xs mt-1.5 font-body glow-text"
                  style={{ color: "#C4956A" }}
                >
                  {errors.service}
                </p>
              )}
            </div>

            {/* Date picker */}
            <div>
              <label
                htmlFor="appt-date"
                className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-body text-[#5C3D2E]/70 mb-2"
              >
                <CalendarDays className="w-3.5 h-3.5" /> Preferred Date
              </label>
              <input
                id="appt-date"
                data-ocid="appointment.date_input"
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
              {errors.date && (
                <p
                  data-ocid="appointment.date_field_error"
                  className="text-xs mt-1.5 font-body glow-text"
                  style={{ color: "#C4956A" }}
                >
                  {errors.date}
                </p>
              )}
            </div>

            {/* Time slot grid */}
            <div>
              <p className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-body text-[#5C3D2E]/70 mb-3">
                <Clock className="w-3.5 h-3.5" /> Time Slot
              </p>
              <div
                data-ocid="appointment.time_slot_grid"
                className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5"
              >
                {TIME_SLOTS.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    data-ocid={`appointment.time_slot.${slot.replace(/[: ]/g, "-")}`}
                    onClick={() => setSelectedTime(slot)}
                    className="rounded-xl py-2.5 text-xs font-body tracking-wide transition-smooth"
                    style={{
                      background:
                        selectedTime === slot
                          ? "linear-gradient(135deg, #C4956A, #D4AF8F)"
                          : "rgba(245,241,232,0.7)",
                      border:
                        selectedTime === slot
                          ? "1px solid rgba(196,149,106,0.6)"
                          : "1px solid rgba(212,175,143,0.3)",
                      color: selectedTime === slot ? "#F5F1E8" : "#5C3D2E",
                      boxShadow:
                        selectedTime === slot
                          ? "0 0 18px rgba(196,149,106,0.45)"
                          : "none",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {errors.time && (
                <p
                  data-ocid="appointment.time_field_error"
                  className="text-xs mt-1.5 font-body glow-text"
                  style={{ color: "#C4956A" }}
                >
                  {errors.time}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              data-ocid="appointment.submit_button"
              disabled={mutation.isPending || isFetching}
              className="relative w-full rounded-full py-4 font-body tracking-widest text-sm uppercase overflow-hidden transition-smooth disabled:opacity-60"
              style={{
                background:
                  "linear-gradient(135deg, #C4956A 0%, #D4AF8F 50%, #8B7355 100%)",
                color: "#F5F1E8",
                boxShadow:
                  "0 6px 30px rgba(196,149,106,0.45), 0 0 0 1px rgba(212,175,143,0.3)",
              }}
            >
              {mutation.isPending ? (
                <span
                  data-ocid="appointment.loading_state"
                  className="flex items-center justify-center gap-2"
                >
                  <span className="w-4 h-4 rounded-full border-2 border-[#F5F1E8] border-t-transparent animate-spin" />
                  Confirming Booking...
                </span>
              ) : (
                "Reserve My Appointment"
              )}
              {/* shimmer overlay */}
              <span
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                  animation: "shimmer 2.5s linear infinite",
                  backgroundSize: "200% 100%",
                }}
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
