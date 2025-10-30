import { ChevronLeft, ChevronRight, Award } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import logo1 from "@/assets/clients/imgi_32_445089_4dc785f578b04dccbb2594988442cb8c~mv2.jpg";
import logo2 from "@/assets/clients/imgi_34_445089_7167fad392be498ab3beef610459a647~mv2.jpg";
import logo3 from "@/assets/clients/imgi_31_445089_409fee478a8d445a90bb39ccb2b6e332~mv2.jpg";
import logo4 from "@/assets/clients/imgi_30_445089_2a6f18f3fc2a42bf9504f86997c3112a~mv2.jpg";
import logo5 from "@/assets/clients/imgi_29_445089_e9e411d30e8447ed99c5cb3c703cbada~mv2.jpg";
import logo6 from "@/assets/clients/imgi_28_445089_5daad0f0af7642339a0097346c1ac511~mv2.jpg";
import logo7 from "@/assets/clients/imgi_36_445089_972865d714474f7ab7302ab66d2f0a29~mv2.jpg";
import logo8 from "@/assets/clients/imgi_35_445089_39bc848d7fe4447d9969660ea5ce16b2~mv2.jpg";
import logo_bmw from "@/assets/clients/logo_bmw.png";

const ClientsCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);
  
  const clients = [
    { name: "Cliente 1", logo: logo1 },
    { name: "Cliente 2", logo: logo2 },
    { name: "Cliente 3", logo: logo3 },
    { name: "Cliente 4", logo: logo4 },
    { name: "Cliente 5", logo: logo5 },
    { name: "Cliente 6", logo: logo6 },
    { name: "Cliente 7", logo: logo7 },
    { name: "Cliente 8", logo: logo8 },
    { name: "BMW", logo: logo_bmw }
  ];

  // Duplicate clients for infinite loop effect
  const duplicatedClients = [...clients, ...clients, ...clients];

  return (
    <section id="clientes" className="relative py-16 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-primary font-semibold text-sm tracking-wider">CLIENTES</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold">
            Alguns dos <span className="bg-gradient-to-r from-cyan-primary to-magenta-primary bg-clip-text text-transparent">nossos clientes</span>
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 rounded-full bg-white shadow-xl hover:bg-gray-100 hover:scale-110 transition-all" 
            onClick={() => setIsPaused(!isPaused)}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 rounded-full bg-white shadow-xl hover:bg-gray-100 hover:scale-110 transition-all" 
            onClick={() => setIsPaused(!isPaused)}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div 
            className="overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div 
              className="flex gap-12 animate-carousel-scroll"
              style={{ 
                animationPlayState: isPaused ? 'paused' : 'running',
                width: 'fit-content'
              }}
            >
              {duplicatedClients.map((client, index) => (
                <div key={index} className="flex-shrink-0 flex items-center justify-center w-56">
                  <div className="group cursor-pointer">
                    <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl">
                      <img 
                        src={client.logo} 
                        alt={client.name}
                        className="w-full h-full object-contain p-4 bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsCarousel;
