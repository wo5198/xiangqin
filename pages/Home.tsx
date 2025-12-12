import React, { useState } from 'react';
import { Search, MapPin, Award, Lock, Crown, Loader2, X, Check } from 'lucide-react';
import { useUsers } from '../context/UserContext';
import { VerificationStatus, UserProfile } from '../types';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { users } = useUsers();
  
  // Filter for Verified users only
  const verifiedUsers = users.filter(u => u.verificationStatus === VerificationStatus.Verified);

  // Unlock logic
  const [unlockedUsers, setUnlockedUsers] = useState<Set<string>>(new Set());
  const [modalUser, setModalUser] = useState<UserProfile | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCardClick = (user: UserProfile) => {
    if (unlockedUsers.has(user.id)) {
      // Already unlocked logic (maybe go to detail)
      alert('正在前往详情页...');
      return;
    }
    setModalUser(user);
  };

  const handleUnlock = () => {
    if (!modalUser) return;
    setIsProcessing(true);
    setTimeout(() => {
      setUnlockedUsers(prev => new Set(prev).add(modalUser.id));
      setIsProcessing(false);
      setModalUser(null);
    }, 1500);
  };

  return (
    <div className="pb-24 min-h-screen bg-offWhite relative">
      {/* Header */}
      <div className="bg-cinnabar text-white px-4 pt-12 pb-24 relative rounded-b-[40px] shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2">
            <span className="font-serif italic text-2xl font-bold">LoveLink</span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full border border-white/30">缘定同城</span>
          </div>
          <div className="flex items-center text-sm opacity-90">
            <MapPin size={14} className="mr-1" />
            <span>杭州</span>
          </div>
        </div>
        
        <h1 className="text-2xl font-bold leading-relaxed">
          遇见对的人<br/>
          <span className="text-champagne text-lg font-normal">严选认证 · 真实婚恋</span>
        </h1>

        {/* Search Bar Float */}
        <div className="absolute -bottom-6 left-4 right-4 h-12 bg-white rounded-full shadow-md flex items-center px-4">
          <Search size={18} className="text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="搜索学历 / 职业 / 兴趣" 
            className="flex-1 bg-transparent outline-none text-sm text-darkInk placeholder:text-gray-300"
          />
        </div>
      </div>

      {/* King Kong Area */}
      <div className="mt-10 px-4 grid grid-cols-4 gap-4">
        {[
          { icon: '📝', label: '实名登记', path: '/register', color: 'bg-red-50' },
          { icon: '👑', label: 'VIP专区', path: '/', color: 'bg-yellow-50' },
          { icon: '👩‍⚖️', label: '红娘审核', path: '/agent', color: 'bg-pink-50' },
          { icon: '🎉', label: '婚庆服务', path: '/services', color: 'bg-blue-50' },
        ].map((item, idx) => (
          <div key={idx} onClick={() => navigate(item.path)} className="flex flex-col items-center space-y-2 cursor-pointer active:scale-95 transition-transform">
            <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center text-xl shadow-sm border border-white`}>
              {item.icon}
            </div>
            <span className="text-xs font-medium text-darkInk">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Recommended List */}
      <div className="px-4 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-darkInk flex items-center">
            <span className="w-1 h-4 bg-cinnabar rounded-full mr-2"></span>
            优质推荐
          </h2>
          <span className="text-xs text-elegantGray">更多 ></span>
        </div>

        {verifiedUsers.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm bg-white rounded-xl border border-gray-100 border-dashed">
             暂无认证用户，请先去红娘工作台审核
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {verifiedUsers.map((user) => {
              const isUnlocked = unlockedUsers.has(user.id);
              return (
                <div 
                  key={user.id} 
                  onClick={() => handleCardClick(user)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col relative group cursor-pointer"
                >
                  {/* Image with Dynamic Blur */}
                  <div className="relative aspect-[3/4] bg-gray-200 overflow-hidden">
                    <img 
                      src={user.avatarUrl} 
                      alt={user.name} 
                      className={`w-full h-full object-cover transition-all duration-700 ${isUnlocked ? 'blur-0' : 'filter blur-[5px]'}`}
                    />
                    
                    {/* Verified Badge */}
                    <div className="absolute top-2 left-2 bg-champagne/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-white flex items-center shadow-sm z-10">
                       <Award size={10} className="mr-1" /> 已核验
                    </div>

                    {/* Lock Overlay (Only if locked) */}
                    {!isUnlocked && (
                      <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-center transition-opacity duration-300">
                          <div className="bg-black/30 p-2.5 rounded-full backdrop-blur-md shadow-lg border border-white/10">
                              <Lock size={18} className="text-white" />
                          </div>
                          <span className="text-white text-[10px] mt-2 font-medium shadow-black drop-shadow-md bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                            点击解锁
                          </span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-3">
                    <div className="flex justify-between items-start">
                        <h3 className="font-bold text-darkInk">{user.name}</h3>
                        <span className="text-xs font-din text-cinnabar font-bold">{user.age}岁</span>
                    </div>
                    <div className="text-[10px] text-elegantGray mt-0.5">{user.hometown}</div>
                    
                    <div className="mt-2 flex flex-wrap gap-1">
                      <span className="text-[10px] bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded border border-gray-100">{user.height}cm</span>
                      <span className="text-[10px] bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded border border-gray-100">{user.education.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Unlock Payment Modal */}
      {modalUser && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-sm rounded-[32px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 relative">
             {/* Modal Header */}
             <div className="bg-gradient-to-r from-[#2c2c2c] to-[#1a1a1a] p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <button 
                  onClick={() => setModalUser(null)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="w-16 h-16 rounded-full border-2 border-champagne mx-auto mb-3 p-1">
                  <img src={modalUser.avatarUrl} className="w-full h-full rounded-full object-cover filter blur-[2px]" />
                </div>
                <h3 className="text-white font-bold text-lg">解锁 {modalUser.name} 的档案</h3>
                <p className="text-champagne text-xs mt-1">查看高清照片 · 获取联系方式</p>
             </div>

             {/* Modal Body */}
             <div className="p-6">
               <div className="flex gap-4 mb-6">
                  <div className="flex-1 border-2 border-champagne bg-yellow-50/50 rounded-xl p-4 flex flex-col items-center justify-center relative cursor-pointer">
                     <div className="absolute -top-2.5 bg-champagne text-white text-[10px] px-2 py-0.5 rounded-full font-bold">推荐</div>
                     <span className="text-sm font-bold text-gray-800">单次解锁</span>
                     <div className="text-cinnabar font-din font-bold text-2xl mt-1">¥ 9.9</div>
                  </div>
                  <div className="flex-1 border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center grayscale opacity-60 cursor-not-allowed">
                     <Crown size={16} className="mb-1" />
                     <span className="text-sm font-bold text-gray-800">开通VIP</span>
                     <div className="text-gray-500 font-din text-xs mt-1">无限畅聊</div>
                  </div>
               </div>

               <button 
                 onClick={handleUnlock}
                 disabled={isProcessing}
                 className="w-full bg-gradient-to-r from-cinnabar to-red-700 text-white font-bold py-3.5 rounded-full shadow-lg shadow-red-600/30 flex items-center justify-center active:scale-95 transition-transform"
               >
                 {isProcessing ? (
                    <><Loader2 className="animate-spin mr-2" /> 支付中...</>
                 ) : (
                    '立即支付 ¥ 9.9'
                 )}
               </button>
               
               <p className="text-center text-[10px] text-gray-400 mt-4">
                 支付即代表同意《用户付费协议》，虚拟商品概不退换
               </p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;