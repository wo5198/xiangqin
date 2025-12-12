import React, { createContext, useState, useContext, useEffect } from 'react';
import { UserProfile, VerificationStatus, Message, HouseStatus } from '../types';
import { MOCK_USERS } from '../constants';

// Initial Mock Current User
const DEFAULT_USER: UserProfile = {
  id: 'current_user',
  name: '游客用户',
  gender: 'male',
  age: 28,
  height: 178,
  weight: 70,
  birthday: '1996-01-01',
  hometown: '杭州市',
  phone: '13800000000',
  avatarUrl: 'https://picsum.photos/400/400?random=999',
  houseStatus: HouseStatus.NeedToBuy,
  carStatus: '未填写',
  education: '本科',
  incomeAnnual: '10-20万',
  smokingDrinking: '不吸烟',
  livingWithParents: '不介意',
  childPlan: '一胎',
  bridewealthExpect: '10万',
  verificationStatus: VerificationStatus.Unsubmitted,
  isVip: false,
  matchCount: 3,
  followers: 12,
  visitors: 45
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    type: 'system',
    title: '欢迎加入 LoveLink',
    content: '欢迎来到缘定同城！完善资料后，红娘将为您进行精准匹配。',
    time: '刚刚',
    read: false
  },
  {
    id: '2',
    type: 'agent',
    title: '红娘王大姐',
    content: '小伙子，我看了你的资料，有几个条件很不错的姑娘挺适合你，周末有空来门店聊聊？',
    avatar: 'https://picsum.photos/200/200?random=50',
    time: '1小时前',
    read: false
  }
];

interface UserContextType {
  users: UserProfile[];
  currentUser: UserProfile;
  messages: Message[];
  updateUserStatus: (id: string, status: VerificationStatus, note?: string) => void;
  addUser: (user: UserProfile) => void;
  updateCurrentUser: (data: Partial<UserProfile>) => void;
  setVipStatus: (status: boolean) => void;
  markMessageRead: (id: string) => void;
  addMessage: (msg: Message) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from LocalStorage or use Default
  const loadState = <T,>(key: string, fallback: T): T => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const [users, setUsers] = useState<UserProfile[]>(() => loadState('lovelink_users', MOCK_USERS));
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => loadState('lovelink_current_user', DEFAULT_USER));
  const [messages, setMessages] = useState<Message[]>(() => loadState('lovelink_messages', INITIAL_MESSAGES));

  // Persistence Effects
  useEffect(() => localStorage.setItem('lovelink_users', JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem('lovelink_current_user', JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem('lovelink_messages', JSON.stringify(messages)), [messages]);

  const updateUserStatus = (id: string, status: VerificationStatus, note?: string) => {
    setUsers(prev => prev.map(user => 
      user.id === id 
        ? { ...user, verificationStatus: status, agentNote: note || user.agentNote } 
        : user
    ));
    
    // Also update current user if it matches
    if (currentUser.id === id) {
        setCurrentUser(prev => ({ ...prev, verificationStatus: status, agentNote: note || prev.agentNote }));
    }
  };

  const addUser = (user: UserProfile) => {
    setUsers(prev => [user, ...prev]);
  };

  const updateCurrentUser = (data: Partial<UserProfile>) => {
    setCurrentUser(prev => ({ ...prev, ...data }));
  };

  const setVipStatus = (status: boolean) => {
    setCurrentUser(prev => ({ ...prev, isVip: status }));
  };

  const markMessageRead = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const addMessage = (msg: Message) => {
      setMessages(prev => [msg, ...prev]);
  }

  return (
    <UserContext.Provider value={{ 
        users, currentUser, messages,
        updateUserStatus, addUser, updateCurrentUser, 
        setVipStatus, markMessageRead, addMessage
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUsers must be used within a UserProvider');
  return context;
};