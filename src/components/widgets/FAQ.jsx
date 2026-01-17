import React, { useState } from 'react';
import SectionWrapper from '../layouts/SectionWrapper';
import SectionTitle from '../shared/SectionTitle';
import Icon from '../shared/Icon';

const faqs = [
  {
    question: 'How early should I place my order?',
    answer: 'We require at least 8 hours notice for standard cakes. For large wedding or complex custom cakes, we recommend ordering 3-7 days in advance.',
  },
  {
    question: 'Can I customize the cake design fully?',
    answer: 'Absolutely! You can upload a reference image or work with our expert chefs to design something unique from scratch.',
  },
  {
    question: 'Do you deliver to my location?',
    answer: 'We currently deliver to all areas within the city limits. Delivery fees may vary based on distance.',
  },
  {
    question: 'Is the cake baked fresh?',
    answer: 'Yes, 100%. We do not freeze or store cakes. Baking starts only after your order is confirmed.',
  },
  {
    question: 'What if delivery is late?',
    answer: 'We value your time. If we are late beyond our promised window, you only pay 70% of the total order price.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <SectionWrapper id="faq" className="bg-white">
      <SectionTitle 
        title="Common Questions" 
        subtitle="FAQ" 
        align="center" 
      />
      
      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div key={index} className="mb-4 border border-gray-100 rounded-xl overflow-hidden">
            <button
              className={`w-full flex items-center justify-between p-5 text-left transition-colors ${
                openIndex === index ? 'bg-pink-50' : 'bg-white hover:bg-gray-50'
              }`}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            >
              <span className={`font-medium ${openIndex === index ? 'text-crushed-berry-500' : 'text-gray-900'}`}>
                {faq.question}
              </span>
              <Icon 
                name={openIndex === index ? 'chevronDown' : 'chevronRight'} 
                size={20} 
                className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-crushed-berry-500' : 'text-gray-400'}`}
              />
            </button>
            
            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-5 pt-0 text-gray-600 leading-relaxed bg-pink-50 text-sm">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default FAQ;
