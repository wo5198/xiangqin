import React from 'react';
import { useUsers } from '../context/UserContext';
import { Message } from '../types';
import { Bell, ChevronRight, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Messages: React.FC = () => {
  const { messages, currentUser } = useUsers();
  const navigate = useNavigate();
  const isVip = currentUser.isVip;

  return (
    <div className="min-h-screen bg-offWhite pb-24 animate-in fade-in duration-300">
        <div className="bg-white px-4 pt-12 pb-4 sticky top-0 z-30 shadow-sm">
            <h1 className="text-xl font-bold text-darkInk">消息中心</h1>
        </div>

        <div className="p-4 space-y-4">
            {/* VIP Upsell Row - Blurred Visitors */}
            <div 
                onClick={() => !isVip && navigate('/vip')}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden cursor-pointer group"
            >
                <div className="flex -space-x-3 overflow-hidden">
                    {[1,2,3].map(i => (
                        <img 
                            key={i} 
                            src={`https://picsum.photos/100/100?random=${i+20}`} 
                            className={`inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover ${!isVip ? 'blur-sm' : ''}`} 
                        />
                    ))}
                </div>
                <div className="flex-1">
                    <div className="text-sm font-bold text-darkInk">3 人看过你的主页</div>
                    <div className="text-xs text-gray-400">其中 1 人对你表示了心动</div>
                </div>
                
                {!isVip ? (
                     <div className="bg-champagne/10 text-yellow-700 text-xs px-3 py-1.5 rounded-full font-bold flex items-center gap-1">
                        <Lock size={12} /> 解锁
                     </div>
                ) : (
                    <ChevronRight className="text-gray-300" size={16} />
                )}
            </div>

            {/* Message List */}
            {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 opacity-50">
                    <img src="https://cdn-icons-png.flaticon.com/512/2665/2665038.png" className="w-24 h-24 mb-4 grayscale opacity-50" alt="empty" />
                    <p className="text-sm text-gray-400">暂无新消息</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {messages.map((msg) => (
                        <MessageItem key={msg.id} msg={msg} />
                    ))}
                </div>
            )}
        </div>
    </div>
  );
};

const MessageItem: React.FC<{ msg: Message }> = ({ msg }) => (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-50 flex gap-3 active:scale-[0.99] transition-transform">
        <div className="relative shrink-0">
            {msg.type === 'system' ? (
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                    <Bell size={20} />
                </div>
            ) : (
                <img src={msg.avatar} className="w-10 h-10 rounded-full object-cover" alt="avatar" />
            )}
            {!msg.read && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>}
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-sm font-bold text-darkInk truncate">{msg.title}</h3>
                <span className="text-[10px] text-gray-400 shrink-0">{msg.time}</span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{msg.content}</p>
        </div>
    </div>
);

export default Messages;