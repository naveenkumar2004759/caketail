import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Visit Us",
    detail: "123 Baker Street, Sweet Town",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Call Us",
    detail: "(555) 123-4567",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email Us",
    detail: "hello@sweetdelights.com",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Hours",
    detail: "Mon-Sat: 7AM-8PM | Sun: 8AM-6PM",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully 🎉");

    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-[#F9F5F0]">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
        {/* Form */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h3 className="text-2xl font-semibold text-red-900 mb-6">Send Us a Message</h3>
          
<h3>Your NAme</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border p-3 hover:text-red-500 rounded-lg"
            />

            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full border p-3 hover:text-red-500 rounded-lg"
            />

            <input
              type="text"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              className="w-full border hover:text-red-500 p-3 rounded-lg"
            />

            <textarea
              placeholder="Your message..."
              required
              rows="4"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="w-full border hover:text-red-500 p-3 rounded-lg"
            />

            <button className="w-full bg-[#D4845A] text-white py-3 rounded-full flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>

        {/* Info */}
        <div className="space-y-6">
          {contactInfo.map((info) => (
            <div
              key={info.title}
              className="flex gap-4 bg-red p-6 rounded-2xl shadow-sm"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#D4845A]/10 text-[#D4845A] rounded-lg">
                {info.icon}
              </div>
              <div>
                <h4 className="font-semibold text-[#3D2B1F]">
                  {info.title}
                </h4>
                <p className="text-sm text-[#7A6455]">{info.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}