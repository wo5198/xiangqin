import React from 'react';
import { useUsers } from '../context/UserContext';
import { VerificationStatus } from '../types';
import { useNavigate } from 'react-router-dom';
import { 
  Crown, ChevronRight, Settings, 
  FileText, HeartHandshake, ShieldCheck, 
  Share2, Headset, UserCog, Wallet, LogOut
} from 'lucide-react';

const Profile: React.FC = () => {
  const { currentUser } = useUsers();
  const navigate = useNavigate();

  const isVip = currentUser.isVip;
  const isVerified = currentUser.verificationStatus === VerificationStatus.Verified;
  const isPending = currentUser.verificationStatus === VerificationStatus.Pending;

  // Header Background Logic
  const getHeaderStyle = () => {
    if (isVip) return 'bg-gradient-to-r from-gray-900 via-gray-800 to-black border-b border-champagne/30';
    if (isVerified) return 'bg-gradient-to-r from-cinnabar to-red-800';
    return 'bg-gradient-to-r from-gray-400 to-gray-500';
  };

  const StatusBadge = () => {
    if (isPending) return <span className="bg-orange-500/20 text-orange-100 border border-orange-200/30 px-2 py-0.5 rounded text-[10px]">审核中</span>;
    if (isVerified) return <span className="bg-white/20 text-white border border-white/30 px-2 py-0.5 rounded text-[10px] flex items-center gap-1"><ShieldCheck size={10} /> 已实名</span>;
    return <span className="bg-black/20 text-white/80 border border-white/10 px-2 py-0.5 rounded text-[10px]">未认证</span>;
  };

  const handleLogout = () => {
     if(confirm('确定要退出登录吗？')) {
        navigate('/');
     }
  }

  return (
    <div className="min-h-screen bg-offWhite pb-24 animate-in fade-in duration-500">
      {/* Premium Header Card */}
      <div className={`relative pt-12 pb-20 px-6 rounded-b-[40px] shadow-lg ${getHeaderStyle()} text-white overflow-hidden transition-all duration-500`}>
        {/* Glow Effects */}
        {isVip && <div className="absolute top-0 right-0 w-64 h-64 bg-champagne/10 blur-[60px] rounded-full pointer-events-none"></div>}
        
        <div className="relative z-10 flex items-center justify-between mb-8">
           <h1 className="text-lg font-bold">个人中心</h1>
           <button onClick={handleLogout}><LogOut className="text-white/80" size={20} /></button>
        </div>

        <div className="relative z-10 flex items-center gap-4">
           <div className={`w-16 h-16 rounded-full p-1 ${isVip ? 'bg-gradient-to-br from-champagne to-yellow-600' : 'bg-white/30'}`}>
              <img src={currentUser.avatarUrl} className="w-full h-full rounded-full object-cover border-2 border-white" alt="avatar" />
           </div>
           
           <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                 <h2 className="text-xl font-bold">{currentUser.name || '注册用户'}</h2>
                 {isVip && <Crown size={16} className="text-champagne fill-champagne" />}
              </div>
              <div className="flex items-center gap-2">
                 <StatusBadge />
                 {isVip && <span className="text-[10px] text-champagne font-bold border border-champagne/50 px-1.5 rounded">VIP 至尊会员</span>}
              </div>
           </div>

           {/* VIP Upsell Button (if not vip) */}
           {!isVip && (
             <button 
                onClick={() => navigate('/vip')}
                className="bg-gradient-to-r from-champagne to-yellow-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg active:scale-95 transition-transform"
             >
                开通会员
             </button>
           )}
        </div>

        {/* Floating Stats Card */}
        <div className="absolute -bottom-10 left-4 right-4 bg-white rounded-2xl shadow-md p-4 flex justify-between items-center text-center">
           <div className="flex-1 border-r border-gray-100">
              <div className="text-lg font-din font-bold text-darkInk">{currentUser.followers || 0}</div>
              <div className="text-xs text-gray-400 mt-1">我的关注</div>
           </div>
           <div className="flex-1 border-r border-gray-100 cursor-pointer" onClick={() => navigate('/messages')}>
              <div className="text-lg font-din font-bold text-darkInk">{currentUser.visitors || 0}</div>
              <div className="text-xs text-gray-400 mt-1">谁看过我</div>
           </div>
           <div className="flex-1">
              <div className="text-lg font-din font-bold text-cinnabar">{currentUser.matchCount || 0}</div>
              <div className="text-xs text-gray-400 mt-1">剩余牵线</div>
           </div>
        </div>
      </div>

      <div className="pt-16 px-4 space-y-4">
        {/* Verification Alert */}
        {!isVerified && !isPending && (
            <div onClick={() => navigate('/register')} className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3">
                    <div className="bg-cinnabar/10 p-2 rounded-full text-cinnabar"><ShieldCheck size={18} /></div>
                    <div>
                        <div className="text-sm font-bold text-darkInk">完成实名认证</div>
                        <div className="text-[10px] text-gray-500">认证后即可解锁每日推荐</div>
                    </div>
                </div>
                <div className="text-xs bg-cinnabar text-white px-3 py-1.5 rounded-full font-bold">去认证</div>
            </div>
        )}

        {/* Menu List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <MenuItem icon={<UserCog size={18} />} label="我的资料" subLabel="完善度 85%" onClick={() => navigate('/register')} />
            <MenuItem icon={<HeartHandshake size={18} />} label="相亲进度" subLabel="2人正在接触中" onClick={() => {}} />
            <MenuItem icon={<FileText size={18} />} label="实名档案" subLabel="已上传3项证明" onClick={() => navigate('/agent')} />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <MenuItem icon={<Wallet size={18} />} label="我的钱包" subLabel="¥ 0.00" onClick={() => {}} />
            <MenuItem icon={<Share2 size={18} />} label="邀请赚钱" subLabel="每单赚 ¥50" onClick={() => {}} />
            <MenuItem icon={<Headset size={18} />} label="联系客服" onClick={() => alert('红娘热线：400-LOVE-LINK')} />
        </div>
      </div>
    </div>
  );
};

const MenuItem = ({ icon, label, subLabel, onClick }: { icon: any, label: string, subLabel?: string, onClick: () => void }) => (
    <div onClick={onClick} className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors cursor-pointer active:bg-gray-100">
        <div className="flex items-center gap-3 text-gray-600">
            {icon}
            <span className="text-sm font-medium text-darkInk">{label}</span>
        </div>
        <div className="flex items-center gap-2">
            {subLabel && <span className="text-xs text-gray-400">{subLabel}</span>}
            <ChevronRight size={16} className="text-gray-300" />
        </div>
    </div>
);

export default Profile;