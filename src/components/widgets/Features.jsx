import React from 'react';
import SectionWrapper from '../layouts/SectionWrapper';
import SectionTitle from '../shared/SectionTitle';
import Card from '../shared/Card';
import Icon from '../shared/Icon';

const features = [
  {
    icon: 'palette',
    title: 'Fully Custom Designs',
    description: 'Design cakes exactly how you imagine them. From layers to flavors, every detail is up to you.',
  },
  {
    icon: 'chef',
    title: 'Expert Cake Guidance',
    description: 'Not sure about the weight or size? Get expert recommendations for your specific event crowd.',
  },
  {
    icon: 'flame',
    title: 'Fresh-On-Order Baking',
    description: 'We don’t believe in pre-made. Every single cake is baked fresh only after you place an order.',
  },
  {
    icon: 'clock',
    title: 'On-Time Guaranteed',
    description: 'We value your special moments. Delivered exactly when you need it, or you get a discount.',
  },
];

const Features = () => {
  return (
    <SectionWrapper id="features" className="bg-white">
      <SectionTitle 
        title="Why Choose Cakelora?" 
        subtitle="The Premium Experience" 
        align="center" 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <Card key={index} className="h-full group hover:bg-pink-50/50">
            <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-crushed-berry-500 transition-colors duration-300">
              <Icon 
                name={feature.icon} 
                size={28} 
                className="text-crushed-berry-500 group-hover:text-white transition-colors duration-300" 
              />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
            <p className="text-gray-600 leading-relaxed">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Features;
