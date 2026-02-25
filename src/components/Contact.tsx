import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Phone, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message received! Our team will contact you shortly.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-xl bg-orange-50 text-orange-600 text-[10px] font-black uppercase tracking-widest mb-6">
                Global Presence
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-zinc-900 mb-6 tracking-tighter">GET IN TOUCH WITH AB STYLE</h2>
              <p className="text-zinc-500 text-lg mb-10 leading-relaxed">
                Have a question about our collections or need assistance with your order? Our concierge team is here to help you step into the future of comfort.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-zinc-200 group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-zinc-400 uppercase tracking-widest">Concierge Email</p>
                    <p className="text-zinc-900 font-bold text-lg">support@abstyle.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-zinc-200 group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-zinc-400 uppercase tracking-widest">Global HQ</p>
                    <p className="text-zinc-900 font-bold text-lg">Milan, Italy</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-zinc-200 group-hover:scale-110 transition-transform">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-zinc-400 uppercase tracking-widest">VIP Support</p>
                    <p className="text-zinc-900 font-bold text-lg">+39 02 123 4567</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-zinc-50 p-8 lg:p-12 rounded-[3rem] border border-zinc-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full -mr-16 -mt-16 opacity-20 blur-3xl"></div>
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full px-6 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900/5 text-zinc-900 transition-all font-medium"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full px-6 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900/5 text-zinc-900 transition-all font-medium"
                    placeholder="email@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-6 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-zinc-900/5 text-zinc-900 transition-all resize-none font-medium"
                    placeholder="How can we help you?"
                  />
                </div>
                <Button type="submit" className="w-full py-8 rounded-2xl group bg-zinc-900 text-white hover:bg-zinc-800 text-lg font-bold">
                  Send Inquiry
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;