import Button from '../shared/Button';
import Badge from '../shared/Badge';
import Icon from '../shared/Icon';

const Hero = () => {

  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden bg-pink-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-light-cyan-100 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div 
            className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000"
          >
            <Badge variant="primary" className="mb-2">
              <Icon name="star" size={12} className="mr-1 inline" /> #1 Premium Cake Studio
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
              Custom Cakes, <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-crushed-berry-500 to-pink-400">
                Crafted for Your Special Moments
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Design your perfect cake exactly the way you want. We bake fresh on order and deliver strictly on time for your weddings, birthdays, and celebrations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="primary" 
                size="lg" 
                onClick={() => document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' })}
              >
                Design Your Cake
              </Button>
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
              >
                View Cake Ideas
              </Button>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                     <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p>Trusted by 500+ happy customers</p>
            </div>
          </div>

          {/* Hero Image */}
          <div 
            className="relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-300"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
               {/* Placeholder until we have real images */}
               <div className="bg-gray-100 aspect-4/5 flex items-center justify-center">
                  <span className="text-gray-400">Premium Cake Image</span>
               </div>
               {/* Using a placeholder image from unsplash for now */}
               <img 
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Delicious Wedding Cake" 
                  className="absolute inset-0 w-full h-full object-cover"
               />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-white rounded-full shadow-xl flex flex-col items-center justify-center p-2 animate-bounce hover:scale-110 transition-transform duration-300 z-20">
              <span className="font-bold text-crushed-berry-500 text-xl">100%</span>
              <span className="text-xs text-center text-gray-500 leading-tight">Fresh<br/>Baked</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
