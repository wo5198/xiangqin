import React, { useState } from 'react';
import { VerificationStatus } from '../types';
import { useUsers } from '../context/UserContext';
import { X, Check, Search, Eye, FileText, ChevronLeft, Calendar, User as UserIcon, GraduationCap, DollarSign, Home, Car, Phone, Ruler, Weight } from 'lucide-react';

const AgentDashboard: React.FC = () => {
  // Use global context
  const { users, updateUserStatus } = useUsers();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [proofModal, setProofModal] = useState<string | null>(null);
  const [agentNote, setAgentNote] = useState('');

  // Derived state
  const pendingUsers = users.filter(u => u.verificationStatus === VerificationStatus.Pending);
  const selectedUser = users.find(u => u.id === selectedUserId);

  const handleApprove = () => {
    if (!selectedUser) return;
    
    // Simulate API delay
    const confirm = window.confirm(`确认通过用户 ${selectedUser.name} 的验证吗？`);
    if (!confirm) return;

    updateUserStatus(selectedUser.id, VerificationStatus.Verified, agentNote || '资料详实，审核通过');
    
    setSelectedUserId(null);
    setAgentNote('');
  };

  const handleReject = () => {
    if (!selectedUser) return;
    
    const reason = window.prompt("请输入驳回原因", "证件模糊，请重新上传");
    if (reason) {
      updateUserStatus(selectedUser.id, VerificationStatus.Rejected, reason);
      setSelectedUserId(null);
      setAgentNote('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row h-screen overflow-hidden">
      {/* Sidebar / List */}
      <div className={`${selectedUserId ? 'hidden md:flex' : 'flex'} md:w-1/3 lg:w-1/4 bg-white flex-col border-r border-gray-200 h-full`}>
        <div className="p-4 border-b border-gray-100 bg-white z-10 shrink-0">
          <h2 className="font-bold text-lg text-cinnabar mb-2 flex items-center">
             <UserIcon size={20} className="mr-2" />
             红娘工作台
             <span className="ml-2 bg-red-100 text-cinnabar text-xs px-2 py-0.5 rounded-full">{pendingUsers.length}</span>
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input type="text" placeholder="搜索待办..." className="w-full bg-gray-50 pl-9 p-2 rounded-lg text-sm outline-none border border-gray-200 focus:border-cinnabar transition-colors" />
          </div>
        </div>
        
        <div className="overflow-y-auto flex-1 p-2 space-y-2">
          {pendingUsers.length === 0 ? (
             <div className="h-64 flex flex-col items-center justify-center text-gray-400 text-sm">
                <Check size={48} className="mb-4 text-green-500 bg-green-50 p-2 rounded-full" />
                <p>暂无待审核用户</p>
                <p className="text-xs text-gray-300 mt-1">您已完成所有工作</p>
             </div>
          ) : (
             pendingUsers.map(user => (
                <div 
                  key={user.id} 
                  onClick={() => setSelectedUserId(user.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer relative group ${
                    selectedUserId === user.id 
                      ? 'bg-red-50 border-cinnabar/30 shadow-sm' 
                      : 'bg-white border-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img src={user.avatarUrl} className="w-12 h-12 rounded-full bg-gray-200 object-cover border border-gray-100" alt="" />
                      <div>
                        <div className="font-bold text-darkInk text-sm flex items-center gap-1">
                            {user.name}
                            {user.gender === 'female' ? <span className="text-pink-500 text-[10px]">♀</span> : <span className="text-blue-500 text-[10px]">♂</span>}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                          <span>{user.age}岁</span>
                          <span className="w-0.5 h-2 bg-gray-300"></span>
                          <span>{user.hometown}</span>
                        </div>
                      </div>
                    </div>
                    <span className="bg-orange-100 text-orange-700 text-[10px] px-2 py-1 rounded-md font-bold whitespace-nowrap">待审核</span>
                  </div>
                  
                  {/* Hover visual cue */}
                  <div className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
                     <ChevronRightSmall />
                  </div>
                </div>
             ))
          )}
        </div>
      </div>

      {/* Main Detail Area */}
      <div className={`${!selectedUserId ? 'hidden md:flex' : 'flex'} flex-1 flex-col h-full bg-offWhite relative overflow-hidden`}>
        {selectedUser ? (
          <>
            {/* Detail Header */}
            <div className="bg-white p-4 shadow-sm flex items-center justify-between shrink-0 z-20">
              <button onClick={() => setSelectedUserId(null)} className="md:hidden flex items-center text-gray-500 font-bold text-sm">
                 <ChevronLeft size={20} className="mr-1" /> 返回列表
              </button>
              <div className="hidden md:block text-sm text-gray-400">
                当前任务 ID: <span className="font-mono text-darkInk">{selectedUser.id}</span>
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">注册时间: 2023-10-27</span>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-32">
              <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Header Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 items-center">
                   <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-4 border-gray-50 shadow-inner">
                      <img src={selectedUser.avatarUrl} className="w-full h-full object-cover" alt="avatar" />
                   </div>
                   <div className="text-center sm:text-left">
                      <h2 className="text-2xl font-bold text-darkInk mb-1">{selectedUser.name}</h2>
                      <p className="text-sm text-gray-500 flex items-center justify-center sm:justify-start gap-2">
                        <Phone size={14} /> {selectedUser.phone}
                      </p>
                   </div>
                   <div className="sm:ml-auto flex flex-col gap-2">
                      <div className="text-xs text-gray-400 text-center">系统智能评分</div>
                      <div className="text-3xl font-din font-bold text-cinnabar text-center">85<span className="text-sm text-gray-400">/100</span></div>
                   </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* STEP 1: Basic Info */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-4 border-b border-gray-50 pb-2">
                            <span className="bg-cinnabar text-white text-xs font-bold px-2 py-0.5 rounded">Step 1</span>
                            <h3 className="font-bold text-darkInk">基础资料核对</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <InfoRow label="年龄" value={`${selectedUser.age} 岁`} icon={<Calendar size={14}/>} />
                            <InfoRow label="生日" value={selectedUser.birthday} icon={<Calendar size={14}/>} />
                            <InfoRow label="身高" value={`${selectedUser.height} cm`} icon={<Ruler size={14}/>} />
                            <InfoRow label="体重" value={`${selectedUser.weight} kg`} icon={<Weight size={14}/>} />
                            <InfoRow label="家乡" value={selectedUser.hometown} icon={<Home size={14}/>} />
                            <InfoRow label="学历" value={selectedUser.education} icon={<GraduationCap size={14}/>} />
                        </div>
                    </div>

                    {/* STEP 2: Assets Info */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-4 border-b border-gray-50 pb-2">
                            <span className="bg-champagne text-white text-xs font-bold px-2 py-0.5 rounded">Step 2</span>
                            <h3 className="font-bold text-darkInk">硬实力/资产</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <InfoRow label="年收入" value={selectedUser.incomeAnnual} icon={<DollarSign size={14}/>} highlight />
                            <InfoRow label="房产状况" value={selectedUser.houseStatus} icon={<Home size={14}/>} highlight />
                            <InfoRow label="车辆状况" value={selectedUser.carStatus} icon={<Car size={14}/>} />
                            <InfoRow label="彩礼/嫁妆" value={selectedUser.bridewealthExpect} icon={<DollarSign size={14}/>} />
                        </div>
                    </div>
                </div>

                {/* Evidence / Proofs */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                   <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-darkInk flex items-center">
                        <span className="w-1 h-4 bg-cinnabar rounded-full mr-2"></span>
                        原件照片审核
                      </h3>
                      <span className="text-xs text-orange-500 bg-orange-50 px-2 py-1 rounded border border-orange-100">
                        ⚠️ 请重点核查证件号码与姓名是否一致
                      </span>
                   </div>
                   
                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* House Proof */}
                      <ProofCard 
                        title="房产证 / 购房合同" 
                        icon={<Home size={16} />}
                        imageUrl={selectedUser.proofHouse}
                        status={selectedUser.houseStatus === '无房' ? 'empty' : selectedUser.proofHouse ? 'present' : 'missing'}
                        onView={() => selectedUser.proofHouse && setProofModal(selectedUser.proofHouse)}
                      />

                      {/* Income Proof */}
                      <ProofCard 
                        title="银行流水 / 纳税证明" 
                        icon={<DollarSign size={16} />}
                        imageUrl={selectedUser.proofIncome}
                        status={selectedUser.proofIncome ? 'present' : 'missing'}
                        onView={() => selectedUser.proofIncome && setProofModal(selectedUser.proofIncome)}
                      />

                       {/* ID Proof */}
                       <ProofCard 
                          title="身份证 (人像面)" 
                          icon={<UserIcon size={16} />}
                          imageUrl="https://picsum.photos/600/400?random=99" 
                          status="present"
                          onView={() => setProofModal("https://picsum.photos/600/400?random=99")}
                        />
                   </div>
                </div>

                {/* Agent Note */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-20">
                   <h3 className="font-bold text-darkInk mb-4">红娘审核意见</h3>
                   <div className="relative">
                     <textarea 
                        className="w-full bg-offWhite p-4 rounded-xl text-sm h-24 outline-none focus:ring-1 focus:ring-cinnabar transition-all resize-none border border-transparent focus:bg-white"
                        placeholder="请输入您的审核评语..."
                        value={agentNote}
                        onChange={e => setAgentNote(e.target.value)}
                     ></textarea>
                     <div className="absolute bottom-2 right-2 flex gap-2">
                        {['资料真实', '条件优质', '建议推荐'].map(tag => (
                            <button 
                                key={tag}
                                onClick={() => setAgentNote(prev => prev ? prev + '，' + tag : tag)}
                                className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded hover:border-cinnabar hover:text-cinnabar transition-colors"
                            >
                                + {tag}
                            </button>
                        ))}
                     </div>
                   </div>
                </div>

              </div>
            </div>

            {/* Floating Action Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100 flex gap-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-30 px-6 md:px-24">
              <button 
                onClick={handleReject} 
                className="flex-1 py-3.5 rounded-xl border-2 border-red-100 bg-red-50 text-red-600 font-bold hover:bg-red-100 hover:border-red-200 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <X size={20} /> 驳回
              </button>
              <button 
                onClick={handleApprove} 
                className="flex-[2] py-3.5 rounded-xl bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Check size={20} /> 通过验证
              </button>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-300">
             <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <FileText size={40} className="text-gray-200" />
             </div>
             <p className="text-lg font-medium text-gray-400">请选择左侧任务进行审核</p>
             <p className="text-sm text-gray-300 mt-2">LoveLink · 严选认证系统</p>
          </div>
        )}
      </div>

      {/* Full Screen Image Modal */}
      {proofModal && (
        <div className="fixed inset-0 bg-black/95 z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setProofModal(null)}>
           <img 
              src={proofModal} 
              alt="Proof Fullscreen" 
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" 
              onClick={(e) => e.stopPropagation()} 
           />
           <button 
              className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              onClick={() => setProofModal(null)}
           >
             <X size={32} />
           </button>
        </div>
      )}
    </div>
  );
};

const ChevronRightSmall = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="m9 18 6-6-6-6"/></svg>
)

const InfoRow = ({ label, value, icon, highlight = false }: { label: string, value: string, icon: React.ReactNode, highlight?: boolean }) => (
    <div className="flex flex-col">
        <span className="text-xs text-gray-400 mb-1 flex items-center gap-1">{icon} {label}</span>
        <span className={`font-medium ${highlight ? 'text-cinnabar font-bold' : 'text-darkInk'}`}>{value}</span>
    </div>
)

const ProofCard = ({ title, icon, imageUrl, status, onView }: { title: string, icon: React.ReactNode, imageUrl?: string, status: 'present' | 'missing' | 'empty', onView?: () => void }) => {
    if (status === 'empty') {
        return (
            <div className="rounded-xl border border-gray-200 border-dashed aspect-video bg-gray-50 flex flex-col items-center justify-center text-gray-400">
                <div className="mb-2 p-2 bg-gray-100 rounded-full">{icon}</div>
                <span className="text-xs font-medium">{title}</span>
                <span className="text-[10px] mt-1 text-gray-300">无需上传</span>
            </div>
        )
    }

    if (status === 'missing' || !imageUrl) {
        return (
             <div className="rounded-xl border border-red-200 border-dashed aspect-video bg-red-50 flex flex-col items-center justify-center text-red-400">
                <div className="mb-2 p-2 bg-white rounded-full">{icon}</div>
                <span className="text-xs font-medium">{title}</span>
                <span className="text-[10px] mt-1 font-bold">未上传 (需驳回)</span>
            </div>
        )
    }

    return (
        <div className="group relative rounded-xl overflow-hidden border border-gray-200 aspect-video bg-gray-100 cursor-pointer" onClick={onView}>
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <button 
                    className="bg-white text-darkInk px-4 py-2 rounded-full text-xs font-bold shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all flex items-center gap-2"
                >
                    <Eye size={14} /> 查看大图
                </button>
            </div>
            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold text-darkInk flex items-center gap-1 shadow-sm">
                {icon} {title}
            </div>
        </div>
    );
};

export default AgentDashboard;