import React from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle2, MapPin, Box } from 'lucide-react';

const OrderTracking: React.FC = () => {
  const steps = [
    { title: 'Order Confirmed', time: 'Aug 14, 10:30 AM', status: 'completed' },
    { title: 'Shipped', time: 'Aug 14, 02:45 PM', status: 'completed' },
    { title: 'In Transit', time: 'Aug 15, 08:20 AM', status: 'active' },
    { title: 'Out for Delivery', time: '-', status: 'pending' },
  ];

  return (
    <div className="py-24 bg-zinc-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-sm border border-zinc-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b border-zinc-100 pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-zinc-900 rounded flex items-center justify-center">
                  <span className="text-white text-[8px] font-bold">AB</span>
                </div>
                <span className="text-xs font-black tracking-widest text-zinc-400">AB STYLE LOGISTICS</span>
              </div>
              <h2 className="text-3xl font-black text-zinc-900 mb-1">Track Your Order</h2>
              <p className="text-zinc-500 font-medium">Order ID: #AB-89421-502</p>
            </div>
            <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold">
              EST. DELIVERY: AUG 16, 2024
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6 relative">
                  {idx !== steps.length - 1 && (
                    <div className={`absolute left-4 top-8 w-[2px] h-12 ${step.status === 'completed' ? 'bg-orange-600' : 'bg-zinc-200'}`} />
                  )}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                    step.status === 'completed' ? 'bg-orange-600 text-white' : 
                    step.status === 'active' ? 'bg-orange-100 text-orange-600 border-2 border-orange-600' : 
                    'bg-zinc-100 text-zinc-400'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle2 size={16} /> : <Box size={16} />}
                  </div>
                  <div>
                    <h4 className={`font-bold ${step.status === 'pending' ? 'text-zinc-400' : 'text-zinc-900'}`}>{step.title}</h4>
                    <p className="text-sm text-zinc-500">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <h4 className="font-bold flex items-center gap-2 mb-4">
                  <MapPin size={18} className="text-orange-600" /> Shipping Destination
                </h4>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  John Doe<br />
                  123 Innovation Drive<br />
                  Tech District, Silicon Valley<br />
                  California, 94025
                </p>
              </div>

              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <h4 className="font-bold flex items-center gap-2 mb-4">
                  <Package size={18} className="text-orange-600" /> Order Details
                </h4>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-lg border border-zinc-200 flex items-center justify-center p-1">
                    <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4354e611-a184-4f90-90e8-12c588fad5bd/ab-style-premium-sneakers-3ffa2409-1772026994777.webp" alt="shoe" className="object-contain" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">AB Swift Runners</p>
                    <p className="text-[10px] text-zinc-500 uppercase">Sonic White | SIZE 10</p>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-orange-100 bg-orange-50/30 rounded-2xl flex items-start gap-3">
                <Truck size={20} className="text-orange-600 shrink-0 mt-1" />
                <p className="text-[10px] text-zinc-600 leading-relaxed">
                  <span className="font-black block mb-1 uppercase">Driver Update</span>
                  Your package is currently being processed at the regional distribution center in San Jose. Expect delivery by 5:00 PM tomorrow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;