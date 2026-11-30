import React from 'react';
import { Link } from 'react-router-dom';

import Button from '../../components/common/Button';

export const HowItWorks = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-navy-mid text-xs font-bold uppercase tracking-wider bg-ivory px-3 py-1 rounded-full border border-gold-soft">
          Student Bazaar Guide
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          How studentBazaar Works
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Get your semester project in a few simple step
        </p>
      </div>

      {/* Pathway 1: For Students / Buyers */}
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-bold text-gold uppercase tracking-wider">Pathway 1</span>
          <h2 className="text-2xl font-bold text-slate-900">For Buyers & Learners</h2>
          <p className="text-xs sm:text-sm text-slate-500">How to discover, buy, and download complete verified project packages.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-ful h-10 rounded-xl bg-black text-white font-bold flex items-center justify-center text-sm">
             01 — Explore projects
            </div>
            <h3 className="font-bold text-slate-900 text-base">Find your project or study resources</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Browse semester projects, notes, FYPs and other academic resources. Choose the project that matches your subject, semester or requirements.
             </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-black text-white  font-bold flex items-center justify-center text-sm">
              02 — Review project details
            </div>
            <h3 className="font-bold text-slate-900 text-base">Check what's included</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Review the project description, technologies, preview, included files and price before placing your orde
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-black text-white  font-bold flex items-center justify-center text-sm">
              03 — Make your payment
            </div>
            <h3 className="font-bold text-slate-900 text-base"> Pay through your preferred method</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
               ay using Easypaisa, JazzCash or 1Bill (where available). Follow the payment instructions provided for your order.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-ful h-10 rounded-xl bg-black text-white  font-bold flex items-center justify-center text-sm">
              04 — Submit payment proof
            </div>
            <h3 className="font-bold text-slate-900 text-base">Upload your transaction screenshot</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
             Enter your transaction details and upload a screenshot of your payment receipt so our admin team can verify your order.
          </p>
          </div>
           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-black text-white  font-bold flex items-center justify-center text-sm">
              05 — Payment verification
            </div>
            <h3 className="font-bold text-slate-900 text-base"> Wait for admin approval</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our admin team reviews your submitted payment proof. Once your payment is verified, your order is approved.
          </p>
          </div>
           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-black text-white     font-bold flex items-center justify-center text-sm">
              06 — Download your files
            </div>
            <h3 className="font-bold text-slate-900 text-base">Access your project resources</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
             After approval, download your project ZIP file, PowerPoint presentation (PPT), and other included resources directly from your account.
          </p>
          </div>
        </div>
      </div>

      {/* Pathway 2: For Student Creators / Sellers */}
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-bold text-gold uppercase tracking-wider">Pathway 2</span>
          <h2 className="text-2xl font-bold text-slate-900">For Student Creators & Sellers</h2>
          <p className="text-xs sm:text-sm text-slate-500">Monetize your high-grade semester projects and FYPs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full   h-10 rounded-xl bg-slate-900 text-gold-soft font-bold flex items-center justify-center text-sm">
              01 — Submit your request
            </div>
            <h3 className="font-bold text-slate-900 text-base">Tell us what you need</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Submit your custom project requirements, description, technologies, deadline and other necessary details.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-slate-900 text-gold-soft font-bold flex items-center justify-center text-sm">
              02 — Admin review
            </div>
            <h3 className="font-bold text-slate-900 text-base">Your request is reviewed</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
             The admin reviews your project requirements and decides whether the request can be accepted or rejected.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-slate-900 text-gold-soft font-bold flex items-center justify-center text-sm">
             03 — Receive email notification
            </div>
            <h3 className="font-bold text-slate-900 text-base"> Get your decision by email</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              You receive an email notification informing you whether your custom project request has been approved or rejected.
            </p>
          </div>
           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-slate-900 text-gold-soft font-bold flex items-center justify-center text-sm">
             04 — Pay 50% advance
            </div>
            <h3 className="font-bold text-slate-900 text-base"> Start your project</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              If approved, the project price and payment instructions are shared. Pay 50% of the agreed price as an advance to begin development.
            </p>
          </div>
           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-slate-900 text-gold-soft font-bold flex items-center justify-center text-sm">
             05 — Project development
            </div>
            <h3 className="font-bold text-slate-900 text-base"> We build your requested project</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              After confirmation of your advance payment, the development process begins according to the agreed requirements.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-full h-10 rounded-xl bg-slate-900 text-gold-soft font-bold flex items-center justify-center text-sm">
            06 — Final delivery & remaining payment
            </div>
            <h3 className="font-bold text-slate-900 text-base">  Pay the remaining 50% and receive your files</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
             Once the project is completed and ready for delivery, pay the remaining 50%. After payment confirmation, receive your project files, ZIP package, PPT and agreed deliverables.
            </p>
          </div>
        </div>
      </div>

       

    </div>
  );
};

export default HowItWorks;
