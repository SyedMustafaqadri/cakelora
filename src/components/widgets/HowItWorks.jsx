import React from 'react';
import SectionWrapper from '../layouts/SectionWrapper';
import SectionTitle from '../shared/SectionTitle';
import Icon from '../shared/Icon';

const steps = [
  {
    icon: 'palette',
    title: 'Choose Your Cake',
    description: 'Select the type of event (Wedding, Birthday, etc.) and explore or upload your design ideas.',
  },
  {
    icon: 'chef',
    title: 'Customize Details',
    description: 'Pick your flavors, number of layers, weight, and specific dietary requirements.',
  },
  {
    icon: 'check',
    title: 'Get Instant Estimate',
    description: 'See the price instantly based on your choices. No hidden fees or surprises.',
  },
  {
    icon: 'clock',
    title: 'We Bake & Deliver',
    description: 'Our chefs bake it fresh. We deliver it to your venue on time, guaranteed.',
  },
];

const HowItWorks = () => {
  return (
    <SectionWrapper id="how-it-works" className="bg-pink-50">
      <SectionTitle 
        title="Simple 4-Step Process" 
        subtitle="How It Works" 
        align="center" 
      />
      
      <div className="relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-pink-200 z-0 mx-20" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-pink-100 flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md group-hover:border-crushed-berry-500 transition-all duration-300 relative">
                <Icon 
                  name={step.icon} 
                  size={32} 
                  className="text-crushed-berry-500" 
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-crushed-berry-500 text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed px-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default HowItWorks;
