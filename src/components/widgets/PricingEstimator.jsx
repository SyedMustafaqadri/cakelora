import React, { useState } from 'react';
import SectionWrapper from '../layouts/SectionWrapper';
import SectionTitle from '../shared/SectionTitle';
import Button from '../shared/Button';
import Icon from '../shared/Icon';

const PricingEstimator = () => {
  const [formData, setFormData] = useState({
    type: 'birthday',
    weight: 2,
    layers: 1,
    complexity: 'medium',
  });

  // Pricing Logic - Calculated directly (Derived State)
  const baseRates = {
    wedding: 1200,
    birthday: 800,
    engagement: 1000,
    corporate: 900,
  };

  const complexityMultipliers = {
    simple: 1.0,
    medium: 1.2,
    complex: 1.5,
  };

  const layerCost = 500;

  const basePrice = baseRates[formData.type] * formData.weight;
  const layersPrice = (formData.layers - 1) * layerCost;
  const subtotal = basePrice + layersPrice;
  const price = Math.round(subtotal * complexityMultipliers[formData.complexity]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'weight' || name === 'layers' ? Number(value) : value,
    }));
  };

  return (
    <SectionWrapper id="pricing" className="bg-linear-to-br from-pink-50 to-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Text & Guarantee */}
        <div>
          <SectionTitle 
            title="Get Your Instant Estimate" 
            subtitle="Transparent Pricing" 
            align="left" 
            className="mb-8"
          />
          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
             Pricing custom cakes shouldn't be a mystery. Use our estimator to get an idea of the cost. 
             Final price may vary slightly based on specific artwork requirements.
          </p>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-pink-100 flex items-start gap-4 mb-8">
            <div className="bg-pink-100 p-3 rounded-full text-crushed-berry-500">
              <Icon name="clock" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg mb-1">On-Time Delivery Guarantee</h4>
              <p className="text-gray-600 text-sm">
                If we are late, you only pay <span className="font-bold text-crushed-berry-500">70%</span> of the price. 
                We value your time as much as you do.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Calculator Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-pink-100/50">
          <div className="space-y-6">
             {/* Cake Type */}
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
               <div className="grid grid-cols-2 gap-2">
                 {['birthday', 'wedding', 'engagement', 'corporate'].map((type) => (
                   <button
                     key={type}
                     onClick={() => setFormData({...formData, type})}
                     className={`py-2 px-4 rounded-lg text-sm capitalize transition-colors border ${
                       formData.type === type 
                         ? 'bg-crushed-berry-500 text-white border-crushed-berry-500' 
                         : 'bg-white text-gray-600 border-gray-200 hover:border-pink-300'
                     }`}
                   >
                     {type}
                   </button>
                 ))}
               </div>
             </div>

             {/* Weight & Layers */}
             <div className="grid grid-cols-2 gap-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Weight (Lbs)</label>
                   <select 
                      name="weight" 
                      value={formData.weight} 
                      onChange={handleChange}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-crushed-berry-500 focus:border-crushed-berry-500 outline-none"
                   >
                      {[1, 2, 3, 4, 5, 6, 8, 10].map(w => (
                        <option key={w} value={w}>{w} Lbs</option>
                      ))}
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Layers</label>
                   <select 
                      name="layers" 
                      value={formData.layers} 
                      onChange={handleChange}
                      className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-crushed-berry-500 focus:border-crushed-berry-500 outline-none"
                   >
                      {[1, 2, 3, 4].map(l => (
                        <option key={l} value={l}>{l} Layer{l > 1 ? 's' : ''}</option>
                      ))}
                   </select>
                </div>
             </div>

             {/* Complexity */}
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Design Complexity</label>
               <div className="flex flex-col gap-2">
                 {[
                   { id: 'simple', label: 'Simple (Minimalist, little decoration)' },
                   { id: 'medium', label: 'Standard (Flowers, writing, toppings)' },
                   { id: 'complex', label: 'Complex (Fondant art, sculpting, intricate)' }
                 ].map((opt) => (
                   <label key={opt.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-pink-50 transition-colors">
                     <input 
                       type="radio" 
                       name="complexity" 
                       value={opt.id}
                       checked={formData.complexity === opt.id}
                       onChange={handleChange}
                       className="text-crushed-berry-500 focus:ring-crushed-berry-500"
                     />
                     <span className="text-sm text-gray-700">{opt.label}</span>
                   </label>
                 ))}
               </div>
             </div>

             {/* Total */}
             <div className="pt-6 border-t border-gray-100">
               <div className="flex justify-between items-end mb-6">
                 <span className="text-gray-500 text-sm font-medium">Estimated Price</span>
                 <span className="text-4xl font-bold text-gray-900">
                   Rs. {price.toLocaleString()}
                 </span>
               </div>
               
               <Button variant="primary" size="lg" className="w-full">
                 Request This Order
               </Button>
               <p className="text-xs text-center text-gray-400 mt-3">
                 *Final price confirmed after expert review.
               </p>
             </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default PricingEstimator;
