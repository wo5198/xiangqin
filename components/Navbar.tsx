import React from 'react';
import { Home, Heart, Briefcase, MessageSquare, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UserContext';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { messages } = useUsers();

  const unreadCount = messages.filter(m => !m.read).length;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_15px_rgba(0,0,0,0.05)] border-t border-gray-100 py-3 px-6 z-50 pb-safe">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <button 
          onClick={() => navigate('/')}
          className={`flex flex-col items-center space-y-1 w-12 ${isActive('/') ? 'text-cinnabar' : 'text-gray-400'}`}
        >
          <Home size={22} strokeWidth={isActive('/') ? 2.5 : 2} />
          <span className="text-[10px] font-medium">首页</span>
        </button>

        <button 
          onClick={() => navigate('/services')}
          className={`flex flex-col items-center space-y-1 w-12 ${isActive('/services') ? 'text-cinnabar' : 'text-gray-400'}`}
        >
          <Briefcase size={22} strokeWidth={isActive('/services') ? 2.5 : 2} />
          <span className="text-[10px] font-medium">筹备</span>
        </button>

        <div className="relative -top-6">
           <button 
             onClick={() => navigate('/')}
             className="w-14 h-14 bg-gradient-to-br from-cinnabar to-red-700 rounded-full shadow-lg shadow-cinnabar/40 flex items-center justify-center text-white border-4 border-white active:scale-95 transition-transform"
           >
             <Heart fill="white" size={24} />
           </button>
        </div>

        <button 
          onClick={() => navigate('/messages')}
          className={`flex flex-col items-center space-y-1 w-12 relative ${isActive('/messages') ? 'text-cinnabar' : 'text-gray-400'}`}
        >
          <div className="relative">
            <MessageSquare size={22} strokeWidth={isActive('/messages') ? 2.5 : 2} />
            {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-red-500 text-white text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full border border-white">
                    {unreadCount}
                </span>
            )}
          </div>
          <span className="text-[10px] font-medium">消息</span>
        </button>

        <button 
          onClick={() => navigate('/profile')}
          className={`flex flex-col items-center space-y-1 w-12 ${isActive('/profile') ? 'text-cinnabar' : 'text-gray-400'}`}
        >
          <User size={22} strokeWidth={isActive('/profile') ? 2.5 : 2} />
          <span className="text-[10px] font-medium">我的</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;