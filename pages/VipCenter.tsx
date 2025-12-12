import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import { Crown, Check, ChevronLeft, Loader2, Star, Zap } from 'lucide-react';

const VipCenter: React.FC = () => {
  const navigate = useNavigate();
  const { setVipStatus } = useUsers();
  const [loading, setLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('quarter');

  const handlePurchase = () => {
    setLoading(true);
    setTimeout(() => {
        setVipStatus(true);
        setLoading(false);
        // Show success and redirect
        alert('恭喜您成为尊贵的至尊会员！');
        navigate('/profile');
    }, 2000);
  };

  const benefits = [
    { icon: <Star size={16} />, text: '解锁高清照片', desc: '查看异性真实面貌' },
    { icon: <Check size={16} />, text: '详细房产信息', desc: '核验房本车本原件' },
    { icon: <Zap size={16} />, text: '无限次牵线', desc: '优先推荐给优质异性' },
    { icon: <Crown size={16} />, text: '尊贵身份标识', desc: '全站专属金色昵称' },
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white pb-safe relative overflow-hidden animate-in fade-in duration-500">
       {/* Background Effects */}
       <div className="absolute top-0 right-0 w-80 h-80 bg-champagne/10 rounded-full blur-[80px]"></div>
       <div className="absolute bottom-0 left-0 w-64 h-64 bg-cinnabar/10 rounded-full blur-[60px]"></div>

       {/* Navbar */}
       <div className="relative z-10 px-4 pt-6 pb-2 flex items-center">
          <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full backdrop-blur-md active:bg-white/20">
             <ChevronLeft size={20} />
          </button>
          <div className="flex-1 text-center font-bold text-lg text-champagne">会员中心</div>
          <div className="w-9"></div> 
       </div>

       {/* Hero Section */}
       <div className="relative z-10 px-6 py-8 text-center">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-champagne to-yellow-700 rounded-full p-0.5 shadow-[0_0_30px_rgba(212,175,55,0.4)] mb-4">
             <div className="w-full h-full bg-[#1a1a1a] rounded-full flex items-center justify-center">
                <Crown size={40} className="text-champagne" fill="#D4AF37" />
             </div>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-champagne to-white bg-clip-text text-transparent mb-2">
            升级至尊 VIP
          </h1>
          <p className="text-white/50 text-xs">开启高品质婚恋特权，脱单快人一步</p>
       </div>

       {/* Benefits Grid */}
       <div className="px-6 grid grid-cols-2 gap-4 mb-8 relative z-10">
          {benefits.map((b, i) => (
             <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm flex flex-col items-center text-center">
                <div className="w-8 h-8 rounded-full bg-champagne/20 flex items-center justify-center text-champagne mb-2">
                    {b.icon}
                </div>
                <div className="font-bold text-sm text-gray-200">{b.text}</div>
                <div className="text-[10px] text-gray-500 mt-1">{b.desc}</div>
             </div>
          ))}
       </div>

       {/* Pricing Cards */}
       <div className="px-4 space-y-3 relative z-10 mb-24">
          <PlanCard 
             id="month" 
             title="月卡尝鲜" 
             price="99" 
             original="168" 
             selected={selectedPlan === 'month'} 
             onClick={() => setSelectedPlan('month')} 
          />
          <PlanCard 
             id="quarter" 
             title="季卡推荐" 
             price="199" 
             original="298" 
             tag="超值热销"
             selected={selectedPlan === 'quarter'} 
             onClick={() => setSelectedPlan('quarter')} 
          />
          <PlanCard 
             id="year" 
             title="年卡特惠" 
             price="365" 
             original="1188" 
             tag="日均1元"
             selected={selectedPlan === 'year'} 
             onClick={() => setSelectedPlan('year')} 
          />
       </div>

       {/* Sticky Footer */}
       <div className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] border-t border-white/10 p-4 pb-8 z-50">
          <button 
             onClick={handlePurchase}
             disabled={loading}
             className="w-full bg-gradient-to-r from-champagne to-yellow-600 text-black font-bold text-lg py-3.5 rounded-full shadow-[0_4px_20px_rgba(212,175,55,0.3)] active:scale-95 transition-transform flex items-center justify-center"
          >
             {loading ? <Loader2 className="animate-spin mr-2" /> : '立即开通权益'}
          </button>
       </div>
    </div>
  );
};

const PlanCard = ({ id, title, price, original, tag, selected, onClick }: any) => (
   <div 
      onClick={onClick}
      className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center ${
         selected 
         ? 'bg-gradient-to-r from-champagne/20 to-yellow-900/20 border-champagne' 
         : 'bg-white/5 border-white/10 hover:bg-white/10'
      }`}
   >
      {tag && (
         <div className="absolute -top-2.5 -left-1 bg-gradient-to-r from-red-500 to-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-r-full shadow-sm">
            {tag}
         </div>
      )}
      <div>
         <div className={`text-sm font-bold ${selected ? 'text-champagne' : 'text-gray-300'}`}>{title}</div>
         <div className="text-white/40 text-xs line-through mt-0.5">原价 ¥{original}</div>
      </div>
      <div className="text-right">
         <div className="flex items-baseline gap-1">
            <span className="text-xs text-champagne">¥</span>
            <span className="text-2xl font-din font-bold text-white">{price}</span>
         </div>
      </div>
   </div>
);

export default VipCenter;