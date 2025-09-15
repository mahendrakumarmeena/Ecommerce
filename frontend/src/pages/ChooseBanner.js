import React from 'react'
import { ArrowRight, Gift, Zap, Shield } from 'lucide-react';

const ChooseBanner = () => {
  return (
    <section className="py-16 md:py-24 bg-slate-100">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why Shop With Us?</h2>
            <p className="text-muted-foreground mt-2">We provide an unparalleled shopping experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-between m-10 lg:ml-20 lg:h-72">
            <div className="text-center p-6  bg-white rounded-lg shadow-sm">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-blue-600 text-white"><Zap size={32} /></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Shipping</h3>
              <p className="text-muted-foreground">Get your products delivered to your doorstep in record time.</p>
            </div>
            <div className="text-center p-6 bg-white shadow-sm  rounded-lg">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-blue-600 text-white"><Shield size={32} /></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
              <p className="text-muted-foreground">Your transactions are safe with our encrypted payment gateway.</p>
            </div>
            <div className="text-center p-6 bg-white shadow-sm  rounded-lg">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-blue-600 text-white"><Gift size={32} /></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Exclusive Deals</h3>
              <p className="text-muted-foreground">Unlock special offers and discounts available only to our customers.</p>
            </div>
          </div>
        </div>
      </section>
  )
}

export default ChooseBanner
