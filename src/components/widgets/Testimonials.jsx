import React from 'react';
import SectionWrapper from '../layouts/SectionWrapper';
import SectionTitle from '../shared/SectionTitle';
import Card from '../shared/Card';
import Icon from '../shared/Icon';

const testimonials = [
  {
    name: 'Ayesha K.',
    role: 'Wedding Client',
    content: 'The cake was exactly like the design I imagined. Everyone loved it! The attention to detail was incredible.',
    rating: 5,
  },
  {
    name: 'Ali R.',
    role: 'Birthday Event',
    content: 'On-time delivery and amazing taste. Highly recommended. The team was very professional and easy to work with.',
    rating: 5,
  },
  {
    name: 'Sarah M.',
    role: 'Engagement Ceremony',
    content: 'Professional service and beautiful craftsmanship. The flavors were rich and the presentation was stunning.',
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <SectionWrapper id="testimonials" className="bg-white">
      <SectionTitle 
        title="Sweet Words from Customers" 
        subtitle="Testimonials" 
        align="center" 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="h-full flex flex-col justify-between" hover={true}>
            <div>
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Icon 
                    key={i} 
                    name="star" 
                    size={16} 
                    className={i < testimonial.rating ? 'fill-current' : 'text-gray-200'} 
                  />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
            </div>
            
            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-crushed-berry-500 font-bold">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                <p className="text-gray-400 text-xs uppercase">{testimonial.role}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;
