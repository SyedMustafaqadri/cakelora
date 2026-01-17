import React from 'react';
import SectionWrapper from '../layouts/SectionWrapper';
import Button from '../shared/Button';

const FinalCTA = () => {
  return (
    <section className="py-24 bg-linear-to-br from-crushed-berry-500 to-pink-500 relative overflow-hidden text-center text-white">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -ml-32 -mt-32" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-black opacity-10 rounded-full blur-3xl -mr-32 -mb-32" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
          Make Your Celebration Unforgettable
        </h2>
        <p className="text-pink-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Design a cake that matches your moment perfectly. We’ll bake it fresh and deliver it on time, so you can focus on the celebration.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            variant="secondary" 
            size="lg"
            className="border-none shadow-xl text-crushed-berry-500 hover:bg-white hover:text-pink-700"
            onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your Custom Cake
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-white text-white hover:bg-white/20 hover:text-white hover:border-white"
          >
            Talk to a Cake Expert
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
