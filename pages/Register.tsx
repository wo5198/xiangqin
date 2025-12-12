import React, { useState, useEffect } from 'react';
import { ChevronLeft, Upload, Shield, Check, Info, Camera, AlertCircle, Loader2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STEPS = ['基本资料', '资产核验', '择偶要求'];

interface FormData {
  name: string;
  gender: string;
  height: string;
  weight: string;
  education: string;
  phone: string;
  proofIdCard: string | null;
  proofHouse: string | null;
  proofCar: string | null;
  partnerAgeRange: string;
  partnerHeight: string;
  acceptDivorce: string;
}

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    gender: '',
    height: '',
    weight: '',
    education: '',
    phone: '',
    proofIdCard: null,
    proofHouse: null,
    proofCar: null,
    partnerAgeRange: '25-30岁',
    partnerHeight: '175cm以上',
    acceptDivorce: '不介意'
  });

  const nextStep = () => {
    if (currentStep === 1) {
      if (!formData.name || !formData.phone || !formData.gender) {
        alert('请完善基本资料');
        return;
      }
    }
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 1500);
  };

  const finishRegistration = () => {
    navigate('/');
  };

  const TagSelect = ({ options, value, onChange }: { options: string[], value: string, onChange: (val: string) => void }) => (
    <div className="flex flex-wrap gap-2">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-4 py-2 rounded-lg text-sm transition-all border font-medium ${
            value === opt 
              ? 'bg-cinnabar text-white border-cinnabar shadow-md transform scale-105' 
              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );

  const FileUpload = ({ label, fieldKey }: { label: string, fieldKey: keyof FormData }) => {
    const [status, setStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
    const [progress, setProgress] = useState(0);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        setStatus('uploading');
        setProgress(0);
        
        // Mock upload progress
        let p = 0;
        const interval = setInterval(() => {
          p += 10;
          setProgress(p);
          if (p >= 100) {
            clearInterval(interval);
            setStatus('success');
            setFormData(prev => ({ 
              ...prev, 
              [fieldKey]: URL.createObjectURL(e.target.files![0]) 
            }));
          }
        }, 100);
      }
    };

    return (
      <div className="mb-5">
        <label className="block text-sm font-bold text-darkInk mb-2 flex items-center justify-between">
          {label}
          {status === 'success' && <span className="text-xs text-green-600 font-normal flex items-center"><Check size={12} className="mr-1"/>上传成功</span>}
        </label>
        
        {status !== 'success' ? (
          <div className="border-2 border-dashed border-gray-300 rounded-xl h-32 flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden group hover:border-cinnabar/50 transition-colors">
            <input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer z-10" 
              onChange={handleFile} 
              disabled={status === 'uploading'}
            />
            
            {status === 'idle' && (
              <>
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Camera className="text-gray-400" size={20} />
                </div>
                <span className="text-xs text-gray-400 font-medium">点击拍照 / 上传</span>
              </>
            )}

            {status === 'uploading' && (
              <div className="w-full px-8 flex flex-col items-center">
                <Loader2 className="animate-spin text-cinnabar mb-2" />
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-cinnabar transition-all duration-300 ease-out" 
                    style={{ width: `${progress}%` }} 
                  />
                </div>
                <span className="text-[10px] text-gray-400 mt-2">正在加密上传...</span>
              </div>
            )}
          </div>
        ) : (
          <div className="relative h-32 w-full rounded-xl overflow-hidden border border-gray-200 group">
             {/* Mock Thumbnail with Blur for Privacy feeling */}
             <div className="w-full h-full bg-gray-800 flex items-center justify-center relative">
                <img 
                  src={formData[fieldKey] as string} 
                  className="w-full h-full object-cover opacity-60" 
                  alt="preview"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Shield className="text-white/80 mb-1" size={24} />
                  <span className="text-white/90 text-xs font-bold border border-white/30 px-2 py-0.5 rounded">隐私保护中</span>
                </div>
                <button 
                  onClick={() => { setStatus('idle'); setFormData(prev => ({...prev, [fieldKey]: null})) }}
                  className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
                >
                  <X size={14} />
                </button>
             </div>
          </div>
        )}
      </div>
    );
  };

  const InputGroup = ({ label, placeholder, value, onChange, type = "text", suffix }: any) => (
    <div className="mb-5">
      <label className="text-sm font-bold text-darkInk block mb-2">{label}</label>
      <div className="relative">
        <input 
          type={type} 
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full bg-white border border-gray-200 p-3.5 rounded-lg text-darkInk focus:ring-1 focus:ring-cinnabar focus:border-cinnabar outline-none transition-all placeholder:text-gray-300 text-sm font-medium" 
          placeholder={placeholder}
        />
        {suffix && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{suffix}</span>}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-offWhite flex flex-col relative">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center sticky top-0 z-40 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)]">
        <button onClick={() => currentStep > 1 ? prevStep() : navigate('/')} className="p-1 -ml-2">
          <ChevronLeft size={24} className="text-darkInk" />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-6">
          {currentStep === 1 ? '基本资料' : currentStep === 2 ? '资产核验' : '择偶要求'}
        </h1>
      </div>

      {/* Progress Bar */}
      <div className="bg-white pt-2 pb-6 px-6">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 h-1 bg-gray-100 -z-0 rounded-full"></div>
          <div 
            className="absolute left-0 top-1/2 h-1 bg-cinnabar -z-0 rounded-full transition-all duration-500" 
            style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
          ></div>
          
          {STEPS.map((step, idx) => {
            const isCompleted = idx + 1 < currentStep;
            const isActive = idx + 1 === currentStep;
            return (
              <div key={idx} className="relative z-10 flex flex-col items-center group">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-4 ${
                    isActive 
                      ? 'bg-cinnabar text-white border-red-100 shadow-lg shadow-cinnabar/30 scale-110' 
                      : isCompleted
                      ? 'bg-cinnabar text-white border-white'
                      : 'bg-white text-gray-300 border-gray-100'
                }`}>
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : idx + 1}
                </div>
                <span className={`text-[10px] mt-2 font-medium transition-colors ${
                  isActive ? 'text-cinnabar' : 'text-gray-400'
                }`}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Form */}
      <div className="flex-1 px-4 py-6 overflow-y-auto pb-32">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-50/50">
          
          {/* STEP 1: Basic Info */}
          {currentStep === 1 && (
            <div className="animate-in slide-in-from-right fade-in duration-300">
               <div className="flex justify-center mb-8">
                  <div className="w-24 h-24 rounded-full bg-gray-50 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 relative overflow-hidden group cursor-pointer hover:border-cinnabar transition-colors">
                     <Camera size={24} className="mb-1" />
                     <span className="text-[10px]">上传头像</span>
                     <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
               </div>

               <InputGroup 
                  label="真实姓名" placeholder="请输入您的姓名" 
                  value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} 
               />

               <div className="mb-5">
                <label className="text-sm font-bold text-darkInk block mb-2">性别</label>
                <TagSelect 
                  options={['男', '女']} 
                  value={formData.gender} 
                  onChange={val => setFormData({...formData, gender: val})} 
                />
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <InputGroup 
                    label="身高" placeholder="170" type="number" suffix="cm"
                    value={formData.height} onChange={(v: string) => setFormData({...formData, height: v})} 
                  />
                  <InputGroup 
                    label="体重" placeholder="60" type="number" suffix="kg"
                    value={formData.weight} onChange={(v: string) => setFormData({...formData, weight: v})} 
                  />
               </div>

               <div className="mb-5">
                  <label className="text-sm font-bold text-darkInk block mb-2">学历</label>
                  <select 
                    value={formData.education} 
                    onChange={e => setFormData({...formData, education: e.target.value})}
                    className="w-full bg-white border border-gray-200 p-3.5 rounded-lg text-darkInk outline-none appearance-none font-medium"
                  >
                    <option value="" disabled>请选择学历</option>
                    {['高中及以下', '大专', '本科', '硕士', '博士'].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
               </div>

               <InputGroup 
                  label="手机号" placeholder="请输入11位手机号" type="tel"
                  value={formData.phone} onChange={(v: string) => setFormData({...formData, phone: v})} 
               />
            </div>
          )}

          {/* STEP 2: Assets Verification */}
          {currentStep === 2 && (
            <div className="animate-in slide-in-from-right fade-in duration-300">
              <div className="bg-orange-50/80 border border-orange-100 p-4 rounded-xl flex items-start gap-3 mb-6">
                <Shield size={18} className="text-orange-500 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-xs font-bold text-orange-800 mb-1">隐私安全保障</h4>
                  <p className="text-[10px] text-orange-700/80 leading-relaxed">
                    所有上传证件仅供红娘人工核验，系统将自动添加“仅供核验”水印，绝不向任何第三方公开。
                  </p>
                </div>
              </div>

              <FileUpload label="身份证 (人像面)" fieldKey="proofIdCard" />
              <FileUpload label="房产证 / 购房合同" fieldKey="proofHouse" />
              <FileUpload label="车辆行驶证" fieldKey="proofCar" />
            </div>
          )}

          {/* STEP 3: Partner Requirements */}
          {currentStep === 3 && (
            <div className="animate-in slide-in-from-right fade-in duration-300">
              <div className="mb-6">
                <label className="text-sm font-bold text-darkInk block mb-2">期望年龄范围</label>
                <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                   <input type="range" className="flex-1 accent-cinnabar h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                   <span className="text-cinnabar font-din font-bold text-lg whitespace-nowrap">{formData.partnerAgeRange}</span>
                </div>
              </div>

              <InputGroup 
                  label="期望身高 (最低)" placeholder="170" type="number" suffix="cm"
                  value={formData.partnerHeight.replace('cm以上', '')} 
                  onChange={(v: string) => setFormData({...formData, partnerHeight: v + 'cm以上'})} 
               />

              <div className="mb-6">
                <label className="text-sm font-bold text-darkInk block mb-2">接受离异</label>
                <TagSelect 
                  options={['不介意', '介意', '视情况而定']} 
                  value={formData.acceptDivorce} 
                  onChange={val => setFormData({...formData, acceptDivorce: val})} 
                />
              </div>

              <div className="bg-gray-50 rounded-xl p-4 text-xs text-gray-500 leading-relaxed flex items-start gap-2">
                 <Info size={14} className="mt-0.5 shrink-0" />
                 红娘将根据您的择偶要求，为您精准匹配库内优质异性。
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Action */}
      <div className="bg-white p-4 border-t border-gray-100 sticky bottom-0 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button 
          onClick={currentStep === 3 ? handleSubmit : nextStep}
          disabled={isSubmitting}
          className={`w-full text-white font-bold py-3.5 rounded-full shadow-lg active:scale-95 transition-all flex items-center justify-center ${
             isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-cinnabar shadow-cinnabar/30'
          }`}
        >
          {isSubmitting ? (
             <><Loader2 className="animate-spin mr-2" /> 提交中...</>
          ) : (
             currentStep === 3 ? '提交档案' : '下一步'
          )}
        </button>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white w-full max-w-sm rounded-[32px] p-8 text-center shadow-2xl transform scale-100 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Check className="text-green-500 w-10 h-10" strokeWidth={3} />
              </div>
              <h2 className="text-xl font-bold text-darkInk mb-2">提交成功</h2>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                您的资料已提交至本地红娘团队。<br/>
                我们将尽快完成人工审核。
              </p>
              <button 
                onClick={finishRegistration}
                className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-2xl hover:bg-black transition-colors"
              >
                返回首页
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Register;