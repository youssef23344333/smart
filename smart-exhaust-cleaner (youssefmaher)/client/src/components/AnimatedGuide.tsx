import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronRight, Volume2, X, ChevronLeft } from 'lucide-react';

interface GuideStep {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  animation: string;
  tips: { ar: string; en: string }[];
}

interface AnimatedGuideProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'ar' | 'en';
}

export function AnimatedGuide({ isOpen, onClose, language }: AnimatedGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const steps: GuideStep[] = [
    {
      id: 'welcome',
      titleAr: 'مرحباً بك! أنا مرشدك الذكي',
      titleEn: 'Welcome! I am your Smart Guide',
      descriptionAr: 'أهلاً بك في مشروع Smart Exhaust Cleaner. سأقوم بشرح المشروع لك بالكامل. هذا المشروع من صنع يوسف ماهر ويهدف لحماية البيئة.',
      descriptionEn: 'Welcome to the Smart Exhaust Cleaner project. I will explain the entire project to you. This project was made by Youssef Maher and aims to protect the environment.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/112524238/ENzhj3BH8oD9AuCszEWnUB/character-guide-QTf9QBLbE2HtuMAK458DAc.webp',
      animation: 'animate-bounce',
      tips: [
        { ar: 'صنع من يوسف ماهر', en: 'Made by Youssef Maher' },
        { ar: 'اضغط على التالي للبدء', en: 'Click Next to start' },
      ],
    },
    {
      id: 'overview',
      titleAr: 'كيف يعمل النظام؟',
      titleEn: 'How does the system work?',
      descriptionAr: 'يقوم النظام بسحب عوادم المصانع وتمريرها عبر حساسات ذكية تقيس نسبة التلوث، ثم يتم تنقيتها كيميائياً قبل خروجها للهواء.',
      descriptionEn: 'The system draws factory exhaust and passes it through smart sensors that measure pollution levels, then it is chemically purified before being released into the air.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/112524238/ENzhj3BH8oD9AuCszEWnUB/character-explaining-NrtiJJqYwKW3S3cN69GQgG.webp',
      animation: 'animate-pulse',
      tips: [
        { ar: 'توفير في الطاقة', en: 'Energy saving' },
        { ar: 'حماية البيئة', en: 'Environmental protection' },
      ],
    },
    {
      id: 'sensors',
      titleAr: 'الحساسات الذكية',
      titleEn: 'Smart Sensors',
      descriptionAr: 'نستخدم حساسات متطورة لقياس NOx و CO و CO2. هذه الحساسات ترسل البيانات لوحدة التحكم لاتخاذ القرار المناسب للتنقية.',
      descriptionEn: 'We use advanced sensors to measure NOx, CO, and CO2. These sensors send data to the control unit to make the appropriate purification decision.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/112524238/ENzhj3BH8oD9AuCszEWnUB/character-pointing-nwxMsrGi2NnZUWWxfJVBvv.webp',
      animation: 'animate-pulse',
      tips: [
        { ar: 'دقة عالية في القياس', en: 'High measurement accuracy' },
        { ar: 'مراقبة لحظية', en: 'Real-time monitoring' },
      ],
    },
    {
      id: 'pcb',
      titleAr: 'لوحة التحكم (PCB)',
      titleEn: 'Control Board (PCB)',
      descriptionAr: 'هنا يكمن العقل المدبر! لوحة الـ PCB التي صممها يوسف ماهر تقوم بمعالجة كل الإشارات والتحكم في المحركات والمضخات.',
      descriptionEn: 'Here lies the mastermind! The PCB board designed by Youssef Maher processes all signals and controls motors and pumps.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/112524238/ENzhj3BH8oD9AuCszEWnUB/character-pointing-nwxMsrGi2NnZUWWxfJVBvv.webp',
      animation: 'animate-bounce',
      tips: [
        { ar: 'تصميم مدمج', en: 'Compact design' },
        { ar: 'سهولة الصيانة', en: 'Easy maintenance' },
      ],
    },
    {
      id: 'conclusion',
      titleAr: 'جاهز للبدء؟',
      titleEn: 'Ready to start?',
      descriptionAr: 'الآن يمكنك استكشاف المحاكي بنفسك. جرب تغيير سرعة المحاكاة وشاهد كيف يتفاعل النظام مع التغيرات. استمتع!',
      descriptionEn: 'Now you can explore the simulator yourself. Try changing the simulation speed and see how the system reacts to changes. Enjoy!',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/112524238/ENzhj3BH8oD9AuCszEWnUB/character-guide-QTf9QBLbE2HtuMAK458DAc.webp',
      animation: 'animate-bounce',
      tips: [
        { ar: 'شكراً لمتابعتك', en: 'Thanks for watching' },
        { ar: 'صنع بكل حب من يوسف ماهر', en: 'Made with love by Youssef Maher' },
      ],
    },
  ];

  const step = steps[currentStep];
  const title = language === 'ar' ? step.titleAr : step.titleEn;
  const description = language === 'ar' ? step.descriptionAr : step.descriptionEn;
  const tips = step.tips.map((tip) => (language === 'ar' ? tip.ar : tip.en));

  useEffect(() => {
    setIsAnimating(true);
    setIsSpeaking(true);
    const timer = setTimeout(() => {
      setIsAnimating(false);
      setIsSpeaking(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [currentStep, language]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-hidden border-2 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.5)] bg-white flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400 animate-pulse" />
            <h2 className="text-xl font-mono font-bold">
              {language === 'ar' ? 'المرشد التفاعلي' : 'Interactive Guide'}
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Character Section */}
          <div className="relative flex justify-center py-4">
            <div className={`absolute inset-0 bg-blue-100 rounded-full blur-3xl opacity-30 scale-75 ${isSpeaking ? 'animate-pulse' : ''}`} />
            <div className={`relative transition-all duration-500 transform ${isAnimating ? 'scale-110 rotate-3' : 'scale-100 rotate-0'}`}>
              <img
                src={step.image}
                alt="Guide Character"
                className={`w-48 h-48 object-contain drop-shadow-2xl ${step.animation} ${isSpeaking ? 'ring-4 ring-blue-400 ring-offset-4 rounded-full' : ''}`}
              />
              {isSpeaking && (
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white p-2 rounded-full animate-bounce">
                  <Volume2 className="w-4 h-4" />
                </div>
              )}
            </div>
          </div>

          {/* Text Section */}
          <div
            className={`space-y-4 transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
            dir={language === 'ar' ? 'rtl' : 'ltr'}
          >
            <h3 className="text-2xl font-bold text-blue-900 text-center">{title}</h3>
            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 shadow-inner">
              <p className="text-lg text-gray-700 leading-relaxed text-center font-medium">
                {description}
              </p>
            </div>
          </div>

          {/* Tips Section */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-3 transition-all duration-500 delay-200 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}
            dir={language === 'ar' ? 'rtl' : 'ltr'}
          >
            {tips.map((tip, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-white border border-blue-100 p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {idx + 1}
                </div>
                <span className="text-sm font-mono text-blue-800">{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer / Navigation */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="font-mono border-blue-200 text-blue-700 hover:bg-blue-50"
            >
              {language === 'ar' ? <ChevronRight className="w-4 h-4 ml-1" /> : <ChevronLeft className="w-4 h-4 mr-1" />}
              {language === 'ar' ? 'السابق' : 'Previous'}
            </Button>
          </div>

          <div className="flex items-center gap-1">
            {steps.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 transition-all duration-300 rounded-full ${
                  idx === currentStep ? 'w-8 bg-blue-600' : 'w-2 bg-blue-200'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={() => {
              if (currentStep === steps.length - 1) {
                onClose();
              } else {
                setCurrentStep(currentStep + 1);
              }
            }}
            className="font-mono bg-blue-600 hover:bg-blue-700 text-white px-6"
          >
            {currentStep === steps.length - 1 
              ? (language === 'ar' ? 'ابدأ الآن' : 'Start Now')
              : (language === 'ar' ? 'التالي' : 'Next')}
            {currentStep !== steps.length - 1 && (language === 'ar' ? <ChevronLeft className="w-4 h-4 mr-1" /> : <ChevronRight className="w-4 h-4 ml-1" />)}
          </Button>
        </div>
      </Card>
    </div>
  );
}
