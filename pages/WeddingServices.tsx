import React, { useState } from 'react';
import { MOCK_SERVICES } from '../constants';
import { Star, ChevronRight, CheckCircle2, X } from 'lucide-react';
import { WeddingService } from '../types';

const CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'photography', label: '婚纱摄影' },
  { id: 'hotel', label: '婚宴酒店' },
  { id: 'jewelry', label: '金银首饰' },
  { id: 'car', label: '婚车租赁' },
];

const WeddingServices: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMerchant, setSelectedMerchant] = useState<string>('');

  const filteredServices = activeTab === 'all' 
    ? MOCK_SERVICES 
    : MOCK_SERVICES.filter(s => s.category === activeTab);

  const handleBooking = (name: string) => {
    setSelectedMerchant(name);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-offWhite pb-24 flex flex-col">
       {/* Stylish Header */}
       <div className="bg-white pt-6 pb-2 px-6 sticky top-0 z-40 shadow-sm">
         <h1 className="text-xl font-bold text-darkInk mb-4 flex items-center">
            <span className="w-1.5 h-6 bg-cinnabar rounded-full mr-3"></span>
            幸福筹备
         </h1>
         
         {/* Category Tabs */}
         <div className="flex overflow-x-auto gap-3 pb-2 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button 
                key={cat.id} 
                onClick={() => setActiveTab(cat.id)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  activeTab === cat.id 
                    ? 'bg-cinnabar text-white shadow-lg shadow-cinnabar/20' 
                    : 'bg-gray-50 text-gray-500 border border-gray-100 hover:bg-gray-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
         </div>
       </div>

       {/* Service List */}
       <div className="flex-1 px-4 pt-6 space-y-5">
         {filteredServices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
               <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                  <Star className="text-gray-300" />
               </div>
               <p className="text-sm">该分类下暂无商家</p>
            </div>
         ) : (
           filteredServices.map(service => (
             <ServiceCard key={service.id} service={service} onBook={() => handleBooking(service.name)} />
           ))
         )}
       </div>

       {/* Booking Success Modal */}
       {modalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl p-6 relative animate-in zoom-in-95 duration-200">
             <button 
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-gray-300 hover:text-gray-500"
             >
                <X size={24} />
             </button>
             
             <div className="flex flex-col items-center text-center mt-4">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-darkInk mb-2">预约成功</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                   已通知 <span className="font-bold text-darkInk">{selectedMerchant}</span><br/>
                   专属红娘稍后将联系您安排探店档期
                </p>
                <button 
                   onClick={() => setModalOpen(false)}
                   className="w-full bg-cinnabar text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-cinnabar/30 hover:bg-red-700 transition-colors"
                >
                   知道了
                </button>
             </div>
          </div>
        </div>
       )}
    </div>
  );
};

interface ServiceCardProps {
  service: WeddingService;
  onBook: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onBook }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_15px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col group">
    {/* Image Area */}
    <div className="h-44 bg-gray-200 relative overflow-hidden">
      <img 
        src={service.coverImage} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        alt={service.name} 
      />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md flex items-center shadow-sm">
        <Star size={12} className="text-yellow-500 fill-yellow-500 mr-1" />
        <span className="text-xs font-bold text-darkInk">{service.rating}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-12">
         <h3 className="text-white font-bold text-lg shadow-black drop-shadow-sm">{service.name}</h3>
      </div>
    </div>
    
    {/* Content Area */}
    <div className="p-4">
      <div className="flex flex-wrap gap-2 mb-4">
        {service.tags.map(tag => (
          <span key={tag} className="text-[10px] text-gray-500 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-gray-50 pt-4">
         <div>
           <span className="text-[10px] text-gray-400">人均 / 桌起</span>
           <div className="text-cinnabar font-din font-bold text-xl">{service.priceRange}</div>
         </div>
         <button 
           onClick={onBook}
           className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 text-yellow-800 px-5 py-2.5 rounded-xl text-sm font-bold flex items-center shadow-sm hover:shadow-md hover:scale-105 transition-all active:scale-95"
         >
           预约探店 <ChevronRight size={14} className="ml-1" />
         </button>
      </div>
    </div>
  </div>
);

export default WeddingServices;