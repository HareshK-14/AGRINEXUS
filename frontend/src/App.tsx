import React, { useState } from 'react';
import {
  LayoutDashboard,
  Sprout,
  Calculator,
  TrendingUp,
  BarChart3,
  QrCode,
  MessageSquare,
  ShoppingBag,
  Award,
  AlertTriangle,
  CheckCircle2,
  Leaf,
  Send,
  User,
  Shield,
  Truck,
  LogOut,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  Sparkles,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Menu,
  X,
  Download,
  FileText,
  MapPin
} from './components/Icons';
import {
  HERO_PADDY_FIELD_PHOTO,
  HERO_PADDY_FIELD_FALLBACK,
  FEATURE_SIMULATOR_PHOTO,
  FEATURE_SIMULATOR_FALLBACK,
  FEATURE_SOIL_PHOTO,
  FEATURE_SOIL_FALLBACK,
  FEATURE_HARVEST_PHOTO,
  FEATURE_HARVEST_FALLBACK,
  FEATURE_MARKET_PHOTO,
  FEATURE_MARKET_FALLBACK,
  AgriImage
} from './utils/agriPhotos';
import QRCode from 'react-qr-code';
import FarmerDashboard from './components/FarmerDashboard';
import { SoilAnalysisCropAdvisor } from './components/SoilAnalysisCropAdvisor';
import { MandiMarketRates } from './components/MandiMarketRates';
import { MyFarmProfile } from './components/MyFarmProfile';
import { HarvestPostHarvestManagement } from './components/HarvestPostHarvestManagement';
import { GovernmentSchemes } from './components/GovernmentSchemes';
import AgriVision from './components/AgriVision';
import CropGrowthTracker from './components/CropGrowthTracker';
import FarmActionPlanner from './components/FarmActionPlanner';
import FarmDecisionWorkflow from './components/FarmDecisionWorkflow';
import BuyerProcurementHub from './components/BuyerProcurementHub';
import BuyerAllocationOptimizer from './components/BuyerAllocationOptimizer';
import { MarketMindView } from './components/MarketMindView';
import { SampurnaImpactPanel } from './components/SampurnaImpactPanel';

interface UserAccount {
  id: string;
  email: string;
  username: string;
  name: string;
  role: 'FARMER' | 'BUYER' | 'ADMIN' | 'SELLER' | 'EXPERT';
  roleTitle: string;
  location: string;
  avatar: string;
  badgeBg: string;
}

const DEMO_ACCOUNTS: UserAccount[] = [
  {
    id: 'farmer1',
    email: 'farmer1@demo.com',
    username: 'farmer1',
    name: 'Rajesh Kumar',
    role: 'FARMER',
    roleTitle: 'Farmer • Thanjavur (Cauvery Delta)',
    location: 'Thanjavur, Tamil Nadu',
    avatar: 'RK',
    badgeBg: 'bg-emerald-600'
  },
  {
    id: 'buyer1',
    email: 'buyer1@demo.com',
    username: 'buyer1',
    name: 'Kavitha Agro Traders',
    role: 'BUYER',
    roleTitle: 'Wholesale Buyer & Food Processor',
    location: 'Chennai & Trichy, Tamil Nadu',
    avatar: 'KA',
    badgeBg: 'bg-blue-600'
  },
  {
    id: 'admin',
    email: 'admin@agrinexus.gov.in',
    username: 'admin',
    name: 'System Administrator',
    role: 'ADMIN',
    roleTitle: 'TNAU Agronomist & Platform Admin',
    location: 'Coimbatore HQ, Tamil Nadu',
    avatar: 'SA',
    badgeBg: 'bg-purple-600'
  }
];

const CROPS = [
  { id: 1, name: 'Paddy (Rice)', tamil: 'நெல்', season: 'Kharif', avgYield: 25, price: 2250 },
  { id: 2, name: 'Maize', tamil: 'மக்காச்சோளம்', season: 'Kharif', avgYield: 22, price: 1950 },
  { id: 3, name: 'Sugarcane', tamil: 'கரும்பு', season: 'Annual', avgYield: 420, price: 350 },
  { id: 4, name: 'Cotton', tamil: 'பருத்தி', season: 'Kharif', avgYield: 11, price: 7100 },
  { id: 5, name: 'Groundnut', tamil: 'வேர்க்கடலை', season: 'Kharif', avgYield: 12, price: 6200 },
  { id: 6, name: 'Banana', tamil: 'வாழை', season: 'Annual', avgYield: 180, price: 1800 },
  { id: 7, name: 'Tomato', tamil: 'தக்காளி', season: 'Rabi', avgYield: 115, price: 2400 },
  { id: 8, name: 'Turmeric', tamil: 'மஞ்சள்', season: 'Kharif', avgYield: 24, price: 6500 }
];

export default function App() {
  // Authentication Gate State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Currently logged in user
  const [currentUser, setCurrentUser] = useState<UserAccount>(DEMO_ACCOUNTS[0]);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [language, setLanguage] = useState<'en' | 'ta'>('en');

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Register Form State
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState<'FARMER' | 'BUYER' | 'SELLER' | 'EXPERT'>('FARMER');
  const [regDistrict, setRegDistrict] = useState('Thanjavur');
  const [regSuccessMsg, setRegSuccessMsg] = useState('');

  // In-app Role Switcher Modal
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Simulation State (Module A)
  const [simCrop, setSimCrop] = useState('Paddy (Rice)');
  const [simArea, setSimArea] = useState(5);
  const [seedCost, setSeedCost] = useState(6000);
  const [fertCost, setFertCost] = useState(12000);
  const [labourCost, setLabourCost] = useState(18000);
  const [irrCost, setIrrCost] = useState(5000);
  const otherCost = 4000;
  const [expectedYield, setExpectedYield] = useState(125); // quintals
  const [expectedPrice, setExpectedPrice] = useState(2250); // ₹ per quintal
  const [simScenario, setSimScenario] = useState<'normal' | 'weather' | 'price'>('normal');

  const totalCost = (seedCost + fertCost + labourCost + irrCost + otherCost) * (simArea / 5);
  const scaledSeed = Math.round(seedCost * (simArea / 5));
  const scaledFert = Math.round(fertCost * (simArea / 5));
  const scaledLabour = Math.round(labourCost * (simArea / 5));
  const scaledIrr = Math.round(irrCost * (simArea / 5));
  const scaledOther = Math.round(otherCost * (simArea / 5));

  const expectedRevenue = expectedYield * expectedPrice;
  const expectedProfit = expectedRevenue - totalCost;
  const breakevenPrice = expectedYield > 0 ? Math.round(totalCost / expectedYield) : 0;
  const breakevenYield = expectedPrice > 0 ? Math.round((totalCost / expectedPrice) * 10) / 10 : 0;

  // Scenario comparisons for AgriTwin
  const adverseWeatherYield = Math.round(expectedYield * 0.8 * 10) / 10;
  const adverseWeatherRevenue = Math.round(adverseWeatherYield * expectedPrice);
  const adverseWeatherProfit = adverseWeatherRevenue - totalCost;
  const adverseWeatherRoi = totalCost > 0 ? Math.round((adverseWeatherProfit / totalCost) * 100) : 0;

  const adversePriceRate = Math.round(expectedPrice * 0.85);
  const adversePriceRevenue = Math.round(expectedYield * adversePriceRate);
  const adversePriceProfit = adversePriceRevenue - totalCost;
  const adversePriceRoi = totalCost > 0 ? Math.round((adversePriceProfit / totalCost) * 100) : 0;

  // Active scenario figures
  const activeSimYield = simScenario === 'weather' ? adverseWeatherYield : expectedYield;
  const activeSimPrice = simScenario === 'price' ? adversePriceRate : expectedPrice;
  const activeSimRevenue = simScenario === 'weather' ? adverseWeatherRevenue : simScenario === 'price' ? adversePriceRevenue : expectedRevenue;
  const activeSimProfit = simScenario === 'weather' ? adverseWeatherProfit : simScenario === 'price' ? adversePriceProfit : expectedProfit;
  const activeSimRoi = totalCost > 0 ? Math.round((activeSimProfit / totalCost) * 100) : 0;

  const exportSimulationCSV = () => {
    const csvRows = [
      ['AgriNexus AI - AgriTwin Digital Farm Simulator Dossier'],
      [`Exported At:`, new Date().toLocaleString()],
      [`Farmer Profile:`, `${currentUser.name} (${currentUser.location})`],
      [''],
      ['CULTIVATION PARAMETERS', 'VALUE', 'UNIT'],
      ['Crop Variety', simCrop, 'Variety'],
      ['Cultivation Area', simArea.toString(), 'Acres'],
      ['Seed & Seedling Cost', `₹${scaledSeed.toLocaleString()}`, 'INR'],
      ['Fertilizer & Soil Nutrition', `₹${scaledFert.toLocaleString()}`, 'INR'],
      ['Labour & Field Operations', `₹${scaledLabour.toLocaleString()}`, 'INR'],
      ['Irrigation & Water Power', `₹${scaledIrr.toLocaleString()}`, 'INR'],
      ['Machinery & Other Costs', `₹${scaledOther.toLocaleString()}`, 'INR'],
      ['Total Cultivation Expenditure', `₹${totalCost.toLocaleString()}`, 'INR'],
      [''],
      ['PROJECTION METRICS', 'NORMAL SCENARIO', 'ADVERSE WEATHER (-20% YIELD)', 'MARKET PRICE DROP (-15% MODAL)'],
      ['Harvest Yield (q)', `${expectedYield} q`, `${adverseWeatherYield} q`, `${expectedYield} q`],
      ['Modal Mandi Price (₹/q)', `₹${expectedPrice}/q`, `₹${expectedPrice}/q`, `₹${adversePriceRate}/q`],
      ['Gross Projected Revenue (₹)', `₹${expectedRevenue.toLocaleString()}`, `₹${adverseWeatherRevenue.toLocaleString()}`, `₹${adversePriceRevenue.toLocaleString()}`],
      ['Total Production Cost (₹)', `₹${totalCost.toLocaleString()}`, `₹${totalCost.toLocaleString()}`, `₹${totalCost.toLocaleString()}`],
      ['Net Realized Profit (₹)', `₹${expectedProfit.toLocaleString()}`, `₹${adverseWeatherProfit.toLocaleString()}`, `₹${adversePriceProfit.toLocaleString()}`],
      ['Return on Investment (ROI)', `${totalCost > 0 ? Math.round((expectedProfit / totalCost) * 100) : 0}%`, `${adverseWeatherRoi}%`, `${adversePriceRoi}%`],
      ['Break-even Price (₹/q)', `₹${breakevenPrice}/q`, `₹${adverseWeatherYield > 0 ? Math.round(totalCost / adverseWeatherYield) : 0}/q`, `₹${breakevenPrice}/q`],
      ['Break-even Yield Required (q)', `${breakevenYield} q`, `${breakevenYield} q`, `${adversePriceRate > 0 ? Math.round((totalCost / adversePriceRate) * 10) / 10 : 0} q`],
      [''],
      ['BENCHMARK DATA SOURCES', 'TNAU Cost of Cultivation Scheme 2026', 'AGMARKNET Thanjavur Regulated Market Modal Trends']
    ];
    const csvContent = csvRows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AgriTwin_Simulation_${simCrop.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // SoilWise State (Module B)
  const [soilN, setSoilN] = useState(85);
  const [soilP, setSoilP] = useState(42);
  const [soilK, setSoilK] = useState(45);
  const [soilPh, setSoilPh] = useState(6.5);
  const [recommendedCrop, setRecommendedCrop] = useState<{ name: string; conf: number; reason: string } | null>(null);

  const handleRecommend = () => {
    let crop = 'Paddy (Rice)';
    let conf = 0.94;
    let reason = 'High nitrogen and potassium with balanced pH 6.5 in Cauvery alluvial belt ideal for Samba paddy.';
    if (soilPh > 7.0 && soilN < 50) {
      crop = 'Cotton';
      conf = 0.88;
      reason = 'Moderate alkaline pH with lower nitrogen demands suitable for black cotton soil.';
    } else if (soilP > 50) {
      crop = 'Groundnut';
      conf = 0.91;
      reason = 'High phosphorus availability supports strong pod development and legume nodulation.';
    }
    setRecommendedCrop({ name: crop, conf, reason });
  };

  // Assistant Chat State (Module F)
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: language === 'ta' 
        ? 'வணக்கம்! நான் விவாசாயி AI குரல் உதவியாளர். உங்கள் மண், பயிர் வளர்ச்சி, உரம், பூச்சி மேலாண்மை மற்றும் மண்டி விலை பற்றி கேளுங்கள்.'
        : 'Welcome to AgriNexus! I am Vivasayi AI Voice & Multimodal Farming Assistant. Ask any question about your field photo, crop recommendations, fertilizer doses, growth timeline, or Mandi prices in English or தமிழ்.',
      time: '12:00 PM'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Text to Speech
  const speakVoice = (text: string) => {
    if (!isVoiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Pick appropriate language voice
    const voices = window.speechSynthesis.getVoices();
    if (language === 'ta') {
      const taVoice = voices.find(v => v.lang.toLowerCase().includes('ta') || v.name.toLowerCase().includes('tamil'));
      if (taVoice) utterance.voice = taVoice;
      utterance.lang = 'ta-IN';
    } else {
      const inVoice = voices.find(v => v.lang.toLowerCase().includes('in') || v.name.toLowerCase().includes('india'));
      if (inVoice) utterance.voice = inVoice;
      utterance.lang = 'en-IN';
    }
    
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Web Speech Recognition
  const handleToggleVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(language === 'ta' ? 'உங்கள் உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை (Chrome/Edge பயன்படுத்தவும்).' : 'Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setChatInput(transcript);
        handleSendChat(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSendChat = (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim()) return;
    const userMsg = { sender: 'user' as const, text: textToSend, time: 'Now' };
    
    const query = textToSend.toLowerCase();
    let reply = "Based on Tamil Nadu Agricultural University (TNAU) guidelines, maintaining optimal NPK ratio of 4:2:1 for cereal crops yields the highest return.";

    if (query.includes('வணக்கம்') || query.includes('hello') || query.includes('hi') || query.includes('விவசாயி') || query.includes('who are you')) {
      reply = language === 'ta'
        ? "வணக்கம்! நான் உங்கள் விவசாயி AI உதவியாளர். உங்கள் மண் பரிசோதனை, தகுதியான பயிர், உர அளவு, விதை ரகங்கள் மற்றும் இன்றைய மண்டி விலை பற்றி எதையும் குரல் மூலம் கேளுங்கள்!"
        : "Hello! I am your Vivasayi AI Voice Assistant. Ask me anything about soil test results, crop recommendations, fertilizer schedules, seed varieties, or live mandi prices in English or தமிழ்!";
    } else if (query.includes('பயிர்') || query.includes('crop') || query.includes('recommend') || query.includes('எந்த பயிர்') || query.includes('நடவு')) {
      reply = language === 'ta'
        ? "தஞ்சாவூர் வண்டல் களிமண் நிலத்திற்கு சம்பா பருவத்தில் CR 1009 சப்-1 பொன்னி நெல் (98% பொருத்தம்) சிறந்தது. கோடை பருவத்தில் (Navarai) எள் (விருத்தாசலம் 2) மற்றும் மணிலா வேர்க்கடலை அதிக லாபம் தரும்."
        : "For Thanjavur alluvial clay soils, Samba Paddy (CR 1009 Sub-1 / ADT 53) is 98% optimal with canal flow. For Summer/Navarai, Sesame (VRI 2) and Groundnut (TMV 14) provide maximum net realization with low water demand.";
    } else if (query.includes('price') || query.includes('விலை') || query.includes('mandi') || query.includes('மண்டி')) {
      reply = language === 'ta'
        ? "தஞ்சாவூர் ஒழுங்குமுறை விற்பனைக் கூடத்தில் (DPC) சம்பா நெல் சராசரி விலை குவிண்டாலுக்கு ₹2,320 (அரசு கொள்முதல் விலை) ஆக உள்ளது. உளுந்து ₹7,400 மற்றும் எள் ₹9,267 ஆக உள்ளது."
        : "Current modal price for Samba Paddy in Thanjavur Mandi is ₹2,320/quintal (Government DPC MSP). Black Gram is trading at ₹7,400/q and Sesame at ₹9,267/q.";
    } else if (query.includes('fertilizer') || query.includes('உரம்') || query.includes('dose') || query.includes('அளவு') || query.includes('npk')) {
      reply = language === 'ta'
        ? "மண் ஆய்வு அட்டைப்படி உங்கள் நிலத்தில் தழைச்சத்து 242 கிலோ (குறைவு). ஏக்கருக்கு 45 கிலோ வேப்ப எண்ணெய் பூசிய யூரியா, 50 கிலோ டிஏபி, 25 கிலோ பொட்டாஷ் மற்றும் 500 கிராம் துத்தநாகம் 3 தவணைகளாக இடவும்."
        : "Based on your Soil Health Card, available Nitrogen is 242 kg/ha (low). Recommended dose per acre: 45 kg Neem-Coated Urea, 50 kg DAP, 25 kg MOP, and 500g chelated zinc applied in 3 splits.";
    } else if (query.includes('blast') || query.includes('disease') || query.includes('நோய்') || query.includes('பூச்சி') || query.includes('மருந்து')) {
      reply = language === 'ta'
        ? "நெல் குலை நோய் மற்றும் உறை அழுகல் தடுப்பிற்கு ஏக்கருக்கு 1 கிலோ சூடோமோனாஸ் புளோரசன்ஸ் 200 லிட்டர் நீரில் கலந்து தெளிக்கவும். தழைச்சத்தை குறைத்து சாம்பல் சத்தை அதிகரிக்கவும்."
        : "To control Paddy Blast and Sheath Blight without chemical residue, apply Pseudomonas fluorescens 1.0% WP @ 2.5 g/L in early morning. Avoid excessive nitrogen fertilizer.";
    } else if (query.includes('seed') || query.includes('விதை') || query.includes('store') || query.includes('வாங்குவது') || query.includes('tnau')) {
      reply = language === 'ta'
        ? "சான்றளிக்கப்பட்ட சிஆர் 1009 சப்-1 பொன்னி மற்றும் வம்பன் 8 உளுந்து விதைகளை தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழக விதை இணையதளம் (tnauseed.in) அல்லது வட்டார வேளாண்மை விரிவாக்க மையம் (AEC) வழியாக 50% மானியத்தில் பெறலாம்."
        : "Certified CR 1009 Sub-1 Paddy seeds and VBN 8 Black Gram are available online via TNAU Seed Portal (tnauseed.in), National Seeds Corp (indiaseeds.com), and at 50% subsidy via TN Agrisnet e-Sevai depots.";
    } else if (query.includes('scheme') || query.includes('திட்டம்') || query.includes('காப்பீடு') || query.includes('pmfby') || query.includes('insurance') || query.includes('மானியம்')) {
      reply = language === 'ta'
        ? "பிரதமர் பயிர் காப்பீட்டுத் திட்டம் (PMFBY) மூலம் சம்பா நெல்லுக்கு ஏக்கருக்கு ₹380 பிரீமியம் செலுத்தி வெள்ளம் மற்றும் வறட்சி இழப்பீடு பெறலாம். மேலும் சொட்டுநீர் பாசனத்திற்கு 100% சிறு/குறு விவசாயி மானியம் உள்ளது."
        : "Under PMFBY Crop Insurance, Samba Paddy premium is ₹380/acre for full flood/drought risk coverage. 100% subsidy is available for Micro-Irrigation (Drip/Sprinkler) for small and marginal farmers.";
    } else if (query.includes('growth') || query.includes('வளர்ச்சி') || query.includes('stage') || query.includes('பருவம்')) {
      reply = language === 'ta'
        ? "உங்கள் வயல் தற்போது 45-வது நாள் தூர்க்கட்டுப் பருவத்தில் உள்ளது. இலைப்பரப்பு 68.2% ஆக உயர்ந்துள்ளது. நீர் வடித்தல் (AWD) மூலம் வேர் காற்றோட்டத்தை உறுதிசெய்யவும்."
        : "Your field is at Day 45 Active Tillering Stage with 68.2% green canopy coverage. Maintain Alternate Wetting & Drying (AWD) to strengthen root anchorage.";
    } else if (query.includes('batch') || query.includes('procure') || query.includes('கொள்முதல்') || query.includes('buy') || query.includes('விளைபொருள்')) {
      reply = language === 'ta'
        ? "தஞ்சாவூர், ஈரோடு மற்றும் திருச்சி மண்டலங்களில் 4 நேரடி விவசாய தொகுப்புகள் தயாராக உள்ளன: சாம்பா நெல் (125 குவிண்டால் @ ₹2,320), மஞ்சள் (80 குவிண்டால் @ ₹6,500), பூவன் வாழை (200 குவிண்டால் @ ₹1,800)."
        : "We currently have active Cauvery Delta produce batches available for direct contracting: Samba CR 1009 Paddy (125q @ ₹2,320/q), Erode Turmeric (80q @ ₹6,500/q), and Poovan Banana (200q @ ₹1,800/q).";
    }

    const aiMsg = { sender: 'ai' as const, text: reply, time: 'Now' };
    setMessages(prev => [...prev, userMsg, aiMsg]);
    if (!presetText) setChatInput('');
    speakVoice(reply);
  };

  // Login handler
  const handleLoginSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoginError('');

    const matched = DEMO_ACCOUNTS.find(
      a => a.email.toLowerCase() === loginEmail.trim().toLowerCase() ||
           a.username.toLowerCase() === loginEmail.trim().toLowerCase()
    );

    if (matched) {
      authenticateUser(matched);
    } else if (loginEmail.trim()) {
      const customUser: UserAccount = {
        id: 'user_' + Date.now(),
        email: loginEmail,
        username: loginEmail.split('@')[0],
        name: loginEmail.split('@')[0].toUpperCase(),
        role: 'FARMER',
        roleTitle: 'Registered Platform Member',
        location: 'Tamil Nadu',
        avatar: loginEmail.substring(0, 2).toUpperCase(),
        badgeBg: 'bg-emerald-600'
      };
      authenticateUser(customUser);
    } else {
      setLoginError('Please enter your email or select one of the demonstration accounts below.');
    }
  };

  // Quick 1-click demo account auto-fill
  const handleSelectDemoAccount = (acc: UserAccount) => {
    setLoginEmail(acc.email);
    setLoginPassword('Demo@1234');
    authenticateUser(acc);
  };

  const authenticateUser = (user: UserAccount) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
    setLoginError('');
    if (user.role === 'FARMER') setActiveTab('dashboard');
    else if (user.role === 'BUYER') setActiveTab('buyer_dashboard');
    else if (user.role === 'ADMIN') setActiveTab('admin_dashboard');
    else setActiveTab('dashboard');
  };

  // Register handler
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regFullName.trim() || !regEmail.trim()) {
      setLoginError('Please provide your Full Name and a valid Email address.');
      return;
    }

    const initials = regFullName
      .split(' ')
      .map(w => w[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() || 'AG';

    let badge = 'bg-emerald-600';
    let title = `${regRole} • ${regDistrict}`;
    if (regRole === 'BUYER') badge = 'bg-blue-600';
    else if (regRole === 'EXPERT') badge = 'bg-purple-600';
    else if (regRole === 'SELLER') badge = 'bg-amber-600';

    const newUser: UserAccount = {
      id: 'reg_' + Date.now(),
      email: regEmail,
      username: regEmail.split('@')[0],
      name: regFullName,
      role: regRole,
      roleTitle: title,
      location: `${regDistrict}, Tamil Nadu`,
      avatar: initials,
      badgeBg: badge
    };

    setRegSuccessMsg(`Account registered for ${regFullName} (${regRole}). Entering AgriNexus Platform...`);
    setTimeout(() => {
      setRegSuccessMsg('');
      authenticateUser(newUser);
    }, 750);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginEmail('');
    setLoginPassword('');
    setLoginError('');
  };

  // Navigation items based on role
  const getNavItems = () => {
    if (currentUser.role === 'BUYER') {
      return [
        { id: 'buyer_dashboard', label: '1. Procurement Hub', icon: Truck, badge: 'Direct' },
        { id: 'buyer_contracts', label: '2. Offers & Contracts', icon: FileText, badge: 'Orders' },
        { id: 'buyer_allocation', label: '3. Logistics & Allocation', icon: Calculator, badge: 'GLOP' },
        { id: 'market', label: '4. Market Intelligence', icon: BarChart3, badge: 'APMC' },
        { id: 'traceability', label: '5. Traceability (QR)', icon: QrCode, badge: 'Origin' }
      ];
    } else if (currentUser.role === 'ADMIN') {
      return [
        { id: 'admin_dashboard', label: 'Platform Command Center', icon: Shield, badge: 'Admin' },
        { id: 'admin_users', label: 'User & Role Registry', icon: User, badge: '5 Roles' },
        { id: 'admin_ml', label: 'FastAPI ML Health', icon: Sprout, badge: 'Port 8001' },
        { id: 'market', label: 'Mandi Price Ingestion', icon: BarChart3, badge: 'Mod D' },
        { id: 'evaluation', label: 'Academic Model Evaluation', icon: Award, badge: 'Metrics' }
      ];
    }
    // Default: FARMER - Main Workflow Modules
    return [
      { id: 'dashboard', label: language === 'ta' ? 'விவசாயி பலகை' : 'Farmer Dashboard', icon: LayoutDashboard },
      { id: 'soil_planning', label: language === 'ta' ? 'மண் ஆய்வு & பயிர் திட்டமிடல்' : 'Soil & Crop Planning', icon: Leaf, badge: '12 SHC' },
      { id: 'assistant', label: language === 'ta' ? 'விவசாயி AI உதவியாளர்' : 'Vivasayi AI Assistant', icon: MessageSquare, badge: 'Voice AI' },
      { id: 'harvest_management', label: language === 'ta' ? 'அறுவடை & இழப்பு மேலாண்மை' : 'Harvest & Post-Harvest', icon: Sprout, badge: 'Sampurna' },
      { id: 'mandi_buyer', label: language === 'ta' ? 'மண்டி விலைகள் & கொள்முதல்' : 'Mandi & Buyer Access', icon: TrendingUp },
      { id: 'gov_schemes', label: language === 'ta' ? 'அரசு திட்டங்கள் & காப்பீடு' : 'Government Schemes & Insurance', icon: Shield },
      { id: 'profile', label: language === 'ta' ? 'எனது பண்ணை விவரம்' : 'My Farm Profile', icon: User }
    ];
  };

  const getPageTitle = () => {
    const item = getNavItems().find(n => n.id === activeTab);
    return item ? item.label : 'Dashboard';
  };

  // =========================================================================
  // VIEW 1: MODERN LIGHT LANDING & AUTHENTICATION PORTAL (Before Login)
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-blue-600 selection:text-white">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]"></div>

        {/* Portal Header */}
        <header className="relative z-30 border-b border-slate-200 backdrop-blur-md bg-white/90 shadow-2xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            {/* Brand Logo Mark */}
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 border border-blue-400/40 flex items-center justify-center shadow-md p-2 text-white">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold tracking-tight text-slate-900">
                    AgriNexus <span className="text-blue-600">AI</span>
                  </span>
                  <span className="text-[10px] font-mono tracking-wider font-semibold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    Tamil Nadu
                  </span>
                </div>
                <p className="text-xs text-slate-500">Agricultural Intelligence & Digital Farming Platform</p>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Language Switcher */}
              <div className="flex items-center bg-slate-100 rounded-xl p-1 text-xs border border-slate-200">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                    language === 'en'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ta')}
                  className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                    language === 'ta'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  தமிழ்
                </button>
              </div>

              {/* Verified Database Connection Status */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-xs font-mono text-teal-700 font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                <span>PostgreSQL 18 Connected</span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section & Authentication Card Container */}
        <main className="relative z-20 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-14">
          {/* LEFT COLUMN: HERO CONTENT */}
          <div className="flex-1 space-y-6 text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-700 shadow-2xs">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Cauvery Delta Regional Agriculture & Academic Vivá Ready</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.15]">
              <span className="text-slate-900 block">Plan Smarter.</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-teal-500 to-blue-600 block mt-1">
                Grow Better. Waste Less.
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              AgriNexus AI unifies crop planning, soil chemistry analytics, harvest surplus prevention, and wholesale mandi pricing into a unified agricultural intelligence platform tailored for Tamil Nadu farmers and buyers.
            </p>

            {/* 1. HERO AGRICULTURAL PHOTOGRAPH WITH FLOATING BADGES & SOFT BLUE GRADIENT */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-xl shadow-blue-900/10 group bg-slate-900">
              <div className="aspect-[16/9] w-full max-h-[350px] relative overflow-hidden">
                <AgriImage
                  src={HERO_PADDY_FIELD_PHOTO}
                  fallbackSrc={HERO_PADDY_FIELD_FALLBACK}
                  alt="Tamil Nadu paddy field with farmer inspecting green rice crops under natural morning sunlight"
                  loading="eager"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Soft Blue Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-blue-600/15 pointer-events-none" />

                {/* Floating Information Badges */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-2 z-10">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-emerald-800 text-xs font-bold shadow-sm flex items-center gap-1.5 border border-emerald-100">
                    <Sprout className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Smart Agriculture</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-blue-800 text-xs font-bold shadow-sm flex items-center gap-1.5 border border-blue-100">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>AI-Powered Crop Planning</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-teal-800 text-xs font-bold shadow-sm flex items-center gap-1.5 border border-teal-100">
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    <span>Tamil Nadu Farming</span>
                  </span>
                </div>

                {/* Bottom Information Overlay */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between text-xs text-white z-10">
                  <div className="bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15">
                    <p className="font-semibold text-[11px] sm:text-xs text-white flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                      <span>Cauvery Delta Samba Paddy Belt • Thanjavur District</span>
                    </p>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] text-blue-100 font-mono bg-blue-600/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                    Real-Time Farm Intelligence
                  </span>
                </div>
              </div>
            </div>

            {/* 2. FOUR AGRICULTURAL FEATURE CARDS WITH HIGH-QUALITY PHOTOGRAPHIC THUMBNAILS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {/* Card 1: AgriTwin Digital Farm Simulator */}
              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs hover:shadow-md hover:border-blue-300 transition duration-200 flex items-start gap-3.5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 shadow-2xs relative bg-slate-100">
                  <AgriImage
                    src={FEATURE_SIMULATOR_PHOTO}
                    fallbackSrc={FEATURE_SIMULATOR_FALLBACK}
                    alt="Aerial photograph of cultivated agricultural farmland"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-blue-700 font-bold text-xs sm:text-sm">
                    <Calculator className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate">AgriTwin Simulator</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug">
                    Pre-sowing break-even pricing, yield forecasts, and crop cultivation profit modeling.
                  </p>
                </div>
              </div>

              {/* Card 2: SoilWise Crop & Soil Intelligence */}
              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs hover:shadow-md hover:border-teal-300 transition duration-200 flex items-start gap-3.5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 shadow-2xs relative bg-slate-100">
                  <AgriImage
                    src={FEATURE_SOIL_PHOTO}
                    fallbackSrc={FEATURE_SOIL_FALLBACK}
                    alt="Rich agricultural soil, plant roots and healthy seedlings"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-teal-700 font-bold text-xs sm:text-sm">
                    <Leaf className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span className="truncate">SoilWise AI</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug">
                    Precision NPK and pH soil recommendation based on TNAU regional agronomic guidelines.
                  </p>
                </div>
              </div>

              {/* Card 3: HarvestGuard Surplus Optimization */}
              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs hover:shadow-md hover:border-blue-300 transition duration-200 flex items-start gap-3.5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 shadow-2xs relative bg-slate-100">
                  <AgriImage
                    src={FEATURE_HARVEST_PHOTO}
                    fallbackSrc={FEATURE_HARVEST_FALLBACK}
                    alt="Golden paddy harvesting and ripe rice grains"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-blue-700 font-bold text-xs sm:text-sm">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate">HarvestGuard AI</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug">
                    Linear programming surplus absorption matching farmgate yield directly to wholesale buyers.
                  </p>
                </div>
              </div>

              {/* Card 4: MarketMind Market Intelligence */}
              <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs hover:shadow-md hover:border-teal-300 transition duration-200 flex items-start gap-3.5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 shadow-2xs relative bg-slate-100">
                  <AgriImage
                    src={FEATURE_MARKET_PHOTO}
                    fallbackSrc={FEATURE_MARKET_FALLBACK}
                    alt="Indian agricultural wholesale market with fresh produce"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-teal-700 font-bold text-xs sm:text-sm">
                    <BarChart3 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span className="truncate">MarketMind AI</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug">
                    Live modal price discovery and trend analysis across 9 Tamil Nadu regulated mandis.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-800">Verified Stack:</span>
              <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-200 font-mono text-[11px] font-medium text-slate-700 shadow-2xs">React 19</span>
              <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-200 font-mono text-[11px] font-medium text-slate-700 shadow-2xs">Spring Boot 3.3.4 (Port 8085)</span>
              <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-200 font-mono text-[11px] font-medium text-slate-700 shadow-2xs">FastAPI ML (Port 8001)</span>
              <span className="bg-white px-2.5 py-1 rounded-lg border border-slate-200 font-mono text-[11px] font-medium text-slate-700 shadow-2xs">PostgreSQL 18</span>
            </div>
          </div>

          {/* RIGHT COLUMN: AUTHENTICATION CARD */}
          <div className="w-full max-w-md self-start lg:sticky lg:top-24">
            <div className="bg-white border border-blue-100 rounded-[22px] p-6 sm:p-7 relative shadow-xl shadow-blue-900/5">
              {/* Tabs: Sign In / Register */}
              <div className="flex bg-slate-100 p-1 rounded-xl mb-6 border border-slate-200" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'login'}
                  onClick={() => { setAuthMode('login'); setLoginError(''); }}
                  className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition cursor-pointer ${
                    authMode === 'login'
                      ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'register'}
                  onClick={() => { setAuthMode('register'); setLoginError(''); }}
                  className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition cursor-pointer ${
                    authMode === 'register'
                      ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Register Account
                </button>
              </div>

              {/* Error and Success Banners */}
              {loginError && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5 font-medium">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{loginError}</span>
                </div>
              )}
              {regSuccessMsg && (
                <div className="mb-4 p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs flex items-center gap-2.5 font-medium">
                  <Check className="w-4 h-4 shrink-0 text-teal-600" />
                  <span>{regSuccessMsg}</span>
                </div>
              )}

              {/* TAB 1: SIGN IN */}
              {authMode === 'login' ? (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Demonstration Profiles (1-Click Fill)
                      </span>
                      <span className="text-[10px] font-mono text-blue-600 font-bold">Academic Demo</span>
                    </div>

                    <div className="space-y-2">
                      {DEMO_ACCOUNTS.map((acc) => (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => handleSelectDemoAccount(acc)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200 hover:border-blue-300 transition cursor-pointer text-left group shadow-2xs"
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full ${acc.badgeBg} flex items-center justify-center font-bold text-xs text-white shadow-xs`}>
                              {acc.avatar}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition">
                                {acc.name}
                              </p>
                              <p className="text-[10px] text-slate-500 font-mono">{acc.email}</p>
                            </div>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${acc.badgeBg}`}>
                            {acc.role}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-slate-200"></div>
                    <span className="flex-shrink mx-3 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Or Sign In with Credentials
                    </span>
                    <div className="flex-grow border-t border-slate-200"></div>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                    <div>
                      <label htmlFor="loginEmailInput" className="block text-xs font-semibold text-slate-700 mb-1">
                        Email or Username
                      </label>
                      <input
                        id="loginEmailInput"
                        type="text"
                        placeholder="e.g. farmer1@demo.com or admin@agrinexus.gov.in"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full py-2.5 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="loginPasswordInput" className="block text-xs font-semibold text-slate-700 mb-1">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="loginPasswordInput"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="w-full py-2.5 pl-3.5 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                        />
                        <button
                          type="button"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold rounded-xl text-sm transition shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      <span>Sign In to AgriNexus</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ) : (
                /* TAB 2: REGISTER NEW ACCOUNT */
                <form onSubmit={handleRegisterSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="regNameInput" className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="regNameInput"
                      type="text"
                      placeholder="e.g. S. Murugesan"
                      required
                      value={regFullName}
                      onChange={(e) => setRegFullName(e.target.value)}
                      className="w-full py-2 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="regEmailInput" className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        id="regEmailInput"
                        type="email"
                        placeholder="farmer@delta.in"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="regPassInput" className="block text-xs font-semibold text-slate-700 mb-1">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="regPassInput"
                          type={showRegPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          required
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          className="w-full py-2 pl-3 pr-8 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                        />
                        <button
                          type="button"
                          aria-label={showRegPassword ? 'Hide password' : 'Show password'}
                          onClick={() => setShowRegPassword(!showRegPassword)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                        >
                          {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="regRoleSelect" className="block text-xs font-semibold text-slate-700 mb-1">
                        Platform Role
                      </label>
                      <select
                        id="regRoleSelect"
                        value={regRole}
                        onChange={(e) => setRegRole(e.target.value as any)}
                        className="w-full py-2 px-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      >
                        <option value="FARMER">👨‍🌾 Farmer / Producer</option>
                        <option value="BUYER">🛒 Wholesale Buyer</option>
                        <option value="SELLER">🌾 Agri Input Seller</option>
                        <option value="EXPERT">🔬 TNAU Agronomist</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="regDistrictSelect" className="block text-xs font-semibold text-slate-700 mb-1">
                        District
                      </label>
                      <select
                        id="regDistrictSelect"
                        value={regDistrict}
                        onChange={(e) => setRegDistrict(e.target.value)}
                        className="w-full py-2 px-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      >
                        <option value="Thanjavur">Thanjavur</option>
                        <option value="Tiruvarur">Tiruvarur</option>
                        <option value="Erode">Erode</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Trichy">Trichy</option>
                        <option value="Madurai">Madurai</option>
                        <option value="Coimbatore">Coimbatore</option>
                        <option value="Salem">Salem</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="regPhoneInput" className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number (KYC Verification)
                    </label>
                    <input
                      id="regPhoneInput"
                      type="tel"
                      placeholder="98765 43210"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full py-2 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold rounded-xl text-sm transition shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer mt-3"
                  >
                    <span>Create Account & Enter Platform</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </main>

        <footer className="relative z-30 border-t border-slate-200 py-4 text-center text-xs text-slate-500 bg-white/80">
          © {new Date().getFullYear()} AgriNexus AI Platform. All rights reserved.
        </footer>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: LOGGED-IN PLATFORM WORKSPACE (CLEAN LIGHT THEME SHELL)
  // =========================================================================
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Top Navigation Bar */}
      <header className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 shadow-2xs">
        <div className="max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            {/* Mobile Nav Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-50 border border-slate-200 text-blue-600 hover:bg-slate-100 transition cursor-pointer"
              title="Toggle Navigation Menu"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 border border-blue-400/40 p-1.5 flex items-center justify-center shadow-xs text-white">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  AgriNexus <span className="text-blue-600">AI</span>
                </h1>
                <span className="text-[10px] font-mono uppercase bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-200 font-semibold">
                  Tamil Nadu
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {language === 'ta' ? 'புத்திசாலித்தனமான விவசாயம் • அதிக லாபம் • குறைந்த விரயம்' : 'Plan Smarter. Grow Better. Earn Better. Waste Less.'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Language Switcher */}
            <div className="flex items-center bg-slate-100 rounded-xl p-1 text-xs border border-slate-200">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  language === 'en' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ta')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  language === 'ta' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                தமிழ்
              </button>
            </div>

            {/* Database Status Chip (Only in Admin view) */}
            {currentUser.role === 'ADMIN' && (
              <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-xs font-mono text-teal-700 font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                <span>PostgreSQL 18</span>
              </div>
            )}

            {/* Profile Badge & Switcher Button */}
            <button
              type="button"
              onClick={() => setIsLoginModalOpen(true)}
              className="flex items-center gap-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-blue-300 px-3 py-1.5 rounded-xl transition text-left cursor-pointer group shadow-2xs"
              title="Click to Switch Profile"
            >
              <div className={`w-8 h-8 rounded-full ${currentUser.badgeBg} flex items-center justify-center font-bold text-white text-xs shadow-xs`}>
                {currentUser.avatar}
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-xs text-slate-900 group-hover:text-blue-600 transition">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-mono uppercase font-semibold">
                    {currentUser.role}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 truncate max-w-[170px]">{currentUser.roleTitle}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition" />
            </button>

            {/* Sign Out Action */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold border border-rose-200 transition cursor-pointer shadow-2xs"
              title="Sign Out to Portal"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb & Quick Switch Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2 shadow-2xs">
        <div className="max-w-[1720px] 2xl:max-w-[1840px] mx-auto flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-blue-600 font-mono font-semibold">Workspace:</span>
            <span className="font-bold text-slate-900">{getPageTitle()}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">{currentUser.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-500 hidden sm:inline font-medium">Quick Profile Switch:</span>
            <button
              type="button"
              onClick={() => handleSelectDemoAccount(DEMO_ACCOUNTS[0])}
              className={`px-2.5 py-1 rounded-lg border text-[11px] transition cursor-pointer ${
                currentUser.id === 'farmer1'
                  ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 font-medium'
              }`}
            >
              👨‍🌾 Farmer
            </button>
            <button
              type="button"
              onClick={() => handleSelectDemoAccount(DEMO_ACCOUNTS[1])}
              className={`px-2.5 py-1 rounded-lg border text-[11px] transition cursor-pointer ${
                currentUser.id === 'buyer1'
                  ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 font-medium'
              }`}
            >
              🛒 Buyer
            </button>
            <button
              type="button"
              onClick={() => handleSelectDemoAccount(DEMO_ACCOUNTS[2])}
              className={`px-2.5 py-1 rounded-lg border text-[11px] transition cursor-pointer ${
                currentUser.id === 'admin'
                  ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 font-medium'
              }`}
            >
              🛡️ Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="flex-1 max-w-[1720px] 2xl:max-w-[1840px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6">
        {/* Mobile Navigation Drawer */}
        {isMobileNavOpen && (
          <div className="lg:hidden w-full bg-white rounded-2xl p-4 mb-2 animate-fadeIn border border-slate-200 shadow-xl">
            <div className="px-2 py-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between border-b border-slate-100 mb-3">
              <span className="text-blue-600">{currentUser.role} Modules Navigation</span>
              <button
                type="button"
                onClick={() => setIsMobileNavOpen(false)}
                className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {getNavItems().map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold shadow-sm'
                        : 'text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                      <span>{tab.label}</span>
                    </div>
                    {tab.badge && (
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold ${isActive ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-700'}`}>
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Desktop Sidebar Nav (Sticky, 240px or Collapsed 72px) */}
        <aside className={`hidden lg:block ${isSidebarCollapsed ? 'w-18' : 'w-60 xl:w-64'} bg-white border border-slate-200 rounded-2xl p-3 h-fit flex-shrink-0 sticky top-20 shadow-xs transition-all duration-200`}>
          <div className={`px-2 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'} border-b border-slate-100 mb-2`}>
            {!isSidebarCollapsed && <span>{currentUser.role} Modules</span>}
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition cursor-pointer"
              title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          <nav className="space-y-1">
            {getNavItems().map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  title={tab.label}
                  className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-3 py-2.5'} rounded-xl text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600 font-bold shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'space-x-3'}`}>
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    {!isSidebarCollapsed && <span className="truncate">{tab.label}</span>}
                  </div>
                  {!isSidebarCollapsed && tab.badge && (
                    <span
                      className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Database Info - only visible in Admin view */}
          {currentUser.role === 'ADMIN' && !isSidebarCollapsed && (
            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                <p className="font-semibold text-teal-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> PostgreSQL 18
                </p>
                <p className="text-slate-500 mt-1">Database: <code className="font-mono text-[11px] text-slate-900 font-semibold">agrinexus</code></p>
                <p className="text-slate-500">All 30 schema tables active.</p>
              </div>
            </div>
          )}
        </aside>

        {/* Dynamic Module Content Panel */}
        <main className="flex-1 min-w-0 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 lg:p-7 min-h-[680px] shadow-xs">
          {/* 1. FARMER DASHBOARD */}
          {activeTab === 'dashboard' && (
            <FarmerDashboard
              language={language}
              currentUser={currentUser}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* 2. SOIL & CROP PLANNING */}
          {(activeTab === 'soil_planning' || activeTab === 'soil_analysis') && (
            <SoilAnalysisCropAdvisor
              language={language}
              farmerName={currentUser.name}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* 3. HARVEST & POST-HARVEST MANAGEMENT (SAMPURNA ALIGNED) */}
          {activeTab === 'harvest_management' && (
            <HarvestPostHarvestManagement
              language={language}
              farmerName={currentUser.name}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* 4. MANDI & BUYER ACCESS */}
          {(activeTab === 'mandi_buyer' || activeTab === 'mandi_rates') && (
            <MandiMarketRates
              language={language}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* 5. GOVERNMENT SCHEMES & CROP INSURANCE */}
          {activeTab === 'gov_schemes' && (
            <GovernmentSchemes
              language={language}
              farmerState="Tamil Nadu"
              farmerCrop="Paddy"
              farmAreaAcres={5.0}
            />
          )}

          {/* 6. MY FARM PROFILE */}
          {activeTab === 'profile' && (
            <MyFarmProfile
              language={language}
              farmerName={currentUser.name}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* BUYER TAB ROUTE ALIAS */}
          {activeTab === 'buyer_contracts' && (
            <BuyerProcurementHub
              language={language}
              currentUser={currentUser}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* HARVEST-TO-MARKET CONNECTED DECISION WORKFLOW */}
          {activeTab === 'workflow' && (
            <FarmDecisionWorkflow language={language} farmerName={currentUser.name} onNavigateTab={(t) => setActiveTab(t)} />
          )}

          {/* AGRIVISION AI */}
          {activeTab === 'agrivision' && (
            <AgriVision language={language} farmerName={currentUser.name} />
          )}

          {/* CROP GROWTH TRACKER */}
          {activeTab === 'growth' && (
            <CropGrowthTracker language={language} farmerName={currentUser.name} />
          )}

          {/* FARM ACTION PLANNER */}
          {activeTab === 'calendar' && (
            <FarmActionPlanner language={language} farmerName={currentUser.name} />
          )}

          {/* 2. AGRITWIN DIGITAL FARM SIMULATOR (MODULE A) */}
          {activeTab === 'simulator' && (
            <div className="space-y-6">
              {/* Simulator Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Calculator className="w-6 h-6 text-blue-600" /> AgriTwin Digital Farm Simulator
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Predict harvest yield, break-even realization threshold, and profit sensitivity across weather and market scenarios prior to sowing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={exportSimulationCSV}
                  className="px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs border border-blue-200 transition flex items-center gap-2 cursor-pointer shadow-2xs"
                  title="Download complete cultivation budget and scenario analysis as CSV"
                >
                  <Download className="w-4 h-4 text-blue-600" />
                  <span>Export Simulation Dossier (CSV)</span>
                </button>
              </div>

              {/* Scenario Selection Tabs */}
              <div className="bg-slate-100 p-1.5 rounded-2xl flex flex-col sm:flex-row gap-2 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setSimScenario('normal')}
                  className={`flex-1 py-3 px-4 rounded-xl text-left transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                    simScenario === 'normal'
                      ? 'bg-white shadow-xs border border-slate-200 text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/60'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">1. Normal Scenario (Baseline)</span>
                    <span className="text-[11px] text-slate-500">Standard monsoon & seasonal market price</span>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold self-start sm:self-auto ${
                    simScenario === 'normal' ? 'bg-teal-50 text-teal-700 border border-teal-200' : 'bg-slate-200 text-slate-600'
                  }`}>
                    100% Yield • ₹{expectedPrice}/q
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSimScenario('weather')}
                  className={`flex-1 py-3 px-4 rounded-xl text-left transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                    simScenario === 'weather'
                      ? 'bg-white shadow-xs border border-amber-300 text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/60'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block text-amber-900">2. Adverse Weather Scenario</span>
                    <span className="text-[11px] text-slate-500">-20% Yield (monsoon deficit / late rain)</span>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold self-start sm:self-auto ${
                    simScenario === 'weather' ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-slate-200 text-slate-600'
                  }`}>
                    80% Yield ({adverseWeatherYield} q)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSimScenario('price')}
                  className={`flex-1 py-3 px-4 rounded-xl text-left transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                    simScenario === 'price'
                      ? 'bg-white shadow-xs border border-rose-300 text-slate-900'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/60'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block text-rose-900">3. Market Price Drop Scenario</span>
                    <span className="text-[11px] text-slate-500">-15% Modal Mandi Price (bumper supply)</span>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold self-start sm:self-auto ${
                    simScenario === 'price' ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-slate-200 text-slate-600'
                  }`}>
                    ₹{adversePriceRate}/q (-15%)
                  </span>
                </button>
              </div>

              {/* Main Simulator Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column: Input Parameters & Cost Breakdown (5 cols) */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                      <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider">
                        Farm Input Parameters
                      </h3>
                      <span className="text-[11px] text-blue-600 font-mono font-semibold">
                        Cauvery Delta Standard
                      </span>
                    </div>

                    <div>
                      <label htmlFor="simCropSelect" className="text-xs font-semibold text-slate-700 block mb-1">
                        Cultivated Crop Variety
                      </label>
                      <select
                        id="simCropSelect"
                        value={simCrop}
                        onChange={(e) => setSimCrop(e.target.value)}
                        className="w-full py-2 px-3 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-900"
                      >
                        {CROPS.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name} ({c.tamil}) — {c.season}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>Cultivation Area: <strong className="text-blue-600 text-sm font-bold">{simArea} Acres</strong></span>
                        <span className="font-mono text-slate-400">1 – 25 Acres</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={25}
                        value={simArea}
                        onChange={(e) => setSimArea(Number(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>

                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Operational Cost Inputs (for 5 acres base)
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label htmlFor="seedCostInput" className="text-[11px] font-semibold text-slate-600 block mb-1">
                            Seeds & Seedlings (₹)
                          </label>
                          <input
                            id="seedCostInput"
                            type="number"
                            value={seedCost}
                            onChange={(e) => setSeedCost(Number(e.target.value))}
                            className="w-full py-1.5 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 font-semibold"
                          />
                        </div>
                        <div>
                          <label htmlFor="fertCostInput" className="text-[11px] font-semibold text-slate-600 block mb-1">
                            Fertilizer & Nutrition (₹)
                          </label>
                          <input
                            id="fertCostInput"
                            type="number"
                            value={fertCost}
                            onChange={(e) => setFertCost(Number(e.target.value))}
                            className="w-full py-1.5 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 font-semibold"
                          />
                        </div>
                        <div>
                          <label htmlFor="labourCostInput" className="text-[11px] font-semibold text-slate-600 block mb-1">
                            Labour & Sowing (₹)
                          </label>
                          <input
                            id="labourCostInput"
                            type="number"
                            value={labourCost}
                            onChange={(e) => setLabourCost(Number(e.target.value))}
                            className="w-full py-1.5 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 font-semibold"
                          />
                        </div>
                        <div>
                          <label htmlFor="irrCostInput" className="text-[11px] font-semibold text-slate-600 block mb-1">
                            Irrigation & Power (₹)
                          </label>
                          <input
                            id="irrCostInput"
                            type="number"
                            value={irrCost}
                            onChange={(e) => setIrrCost(Number(e.target.value))}
                            className="w-full py-1.5 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 font-semibold"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Production & Market Targets
                      </p>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label htmlFor="expYieldInput" className="text-[11px] font-semibold text-slate-600 block mb-1">
                            Baseline Yield (Quintals)
                          </label>
                          <input
                            id="expYieldInput"
                            type="number"
                            value={expectedYield}
                            onChange={(e) => setExpectedYield(Number(e.target.value))}
                            className="w-full py-1.5 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 font-bold"
                          />
                        </div>
                        <div>
                          <label htmlFor="expPriceInput" className="text-[11px] font-semibold text-slate-600 block mb-1">
                            Modal Mandi Price (₹/q)
                          </label>
                          <input
                            id="expPriceInput"
                            type="number"
                            value={expectedPrice}
                            onChange={(e) => setExpectedPrice(Number(e.target.value))}
                            className="w-full py-1.5 px-3 bg-white border border-slate-200 rounded-xl font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-blue-700 font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Visual Cost Breakdown Horizontal Bars */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider">
                        Expenditure Cost Breakdown
                      </h4>
                      <span className="font-mono text-xs font-bold text-slate-900">
                        Total: ₹{totalCost.toLocaleString()}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <div className="flex justify-between text-slate-600 mb-1">
                          <span className="font-medium">Labour & Operations</span>
                          <span className="font-mono font-semibold text-slate-900">
                            ₹{scaledLabour.toLocaleString()} ({totalCost > 0 ? Math.round((scaledLabour / totalCost) * 100) : 0}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${totalCost > 0 ? (scaledLabour / totalCost) * 100 : 0}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-slate-600 mb-1">
                          <span className="font-medium">Fertilizer & Soil Nutrition</span>
                          <span className="font-mono font-semibold text-slate-900">
                            ₹{scaledFert.toLocaleString()} ({totalCost > 0 ? Math.round((scaledFert / totalCost) * 100) : 0}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${totalCost > 0 ? (scaledFert / totalCost) * 100 : 0}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-slate-600 mb-1">
                          <span className="font-medium">Seeds & Planting Material</span>
                          <span className="font-mono font-semibold text-slate-900">
                            ₹{scaledSeed.toLocaleString()} ({totalCost > 0 ? Math.round((scaledSeed / totalCost) * 100) : 0}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${totalCost > 0 ? (scaledSeed / totalCost) * 100 : 0}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-slate-600 mb-1">
                          <span className="font-medium">Irrigation & Power Supply</span>
                          <span className="font-mono font-semibold text-slate-900">
                            ₹{scaledIrr.toLocaleString()} ({totalCost > 0 ? Math.round((scaledIrr / totalCost) * 100) : 0}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${totalCost > 0 ? (scaledIrr / totalCost) * 100 : 0}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-slate-600 mb-1">
                          <span className="font-medium">Machinery & Contingencies</span>
                          <span className="font-mono font-semibold text-slate-900">
                            ₹{scaledOther.toLocaleString()} ({totalCost > 0 ? Math.round((scaledOther / totalCost) * 100) : 0}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-slate-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${totalCost > 0 ? (scaledOther / totalCost) * 100 : 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Active Outcome, Revenue vs Cost Meter & Comparison Matrix (7 cols) */}
                <div className="lg:col-span-7 space-y-5">
                  {/* Primary Active Outcome Card */}
                  <div className="bg-white border-2 border-blue-200 rounded-2xl p-6 shadow-sm space-y-5 relative overflow-hidden">
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                          {simScenario === 'normal' ? 'Normal Baseline Scenario' : simScenario === 'weather' ? 'Weather Deficit Scenario' : 'Price Contraction Scenario'}
                        </span>
                        <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                          {simCrop} Cultivation Projection
                        </h3>
                      </div>
                      <span className={`text-xs font-mono font-bold px-3 py-1.5 rounded-xl border ${
                        activeSimRoi >= 80 ? 'bg-teal-50 text-teal-700 border-teal-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        Estimated ROI: +{activeSimRoi}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-slate-500 font-medium block">Total Cultivation Cost</span>
                        <span className="text-base font-bold text-slate-900 font-mono mt-0.5 block">
                          ₹{totalCost.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-slate-500">₹{Math.round(totalCost / simArea)}/acre</span>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-slate-500 font-medium block">Expected Yield</span>
                        <span className="text-base font-bold text-slate-900 font-mono mt-0.5 block">
                          {activeSimYield} Quintals
                        </span>
                        <span className="text-[10px] text-slate-500">{(activeSimYield / simArea).toFixed(1)} q/acre</span>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-slate-500 font-medium block">Mandi Modal Price</span>
                        <span className="text-base font-bold text-slate-900 font-mono mt-0.5 block">
                          ₹{activeSimPrice} / q
                        </span>
                        <span className="text-[10px] text-blue-600 font-semibold">Agmarknet Thanjavur</span>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-slate-500 font-medium block">Gross Revenue</span>
                        <span className="text-base font-bold text-slate-900 font-mono mt-0.5 block">
                          ₹{activeSimRevenue.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-slate-500">Pre-harvest valuation</span>
                      </div>
                    </div>

                    {/* Net Expected Profit & Break-even Bar */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                      <div>
                        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">
                          Net Expected Profit ({simScenario.toUpperCase()})
                        </span>
                        <span className={`text-4xl font-extrabold font-mono mt-0.5 block ${
                          activeSimProfit >= 0 ? 'text-teal-600' : 'text-rose-600'
                        }`}>
                          ₹{activeSimProfit.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-500 mt-0.5 block">
                          Profit margin: ₹{Math.round(activeSimProfit / simArea).toLocaleString()} per acre
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-center">
                          <span className="text-[10px] text-blue-700 font-semibold uppercase block">Break-Even Price</span>
                          <span className="text-sm font-mono font-bold text-blue-900">₹{breakevenPrice} / q</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-center">
                          <span className="text-[10px] text-teal-700 font-semibold uppercase block">Break-Even Yield</span>
                          <span className="text-sm font-mono font-bold text-teal-900">{breakevenYield} q</span>
                        </div>
                      </div>
                    </div>

                    {/* Revenue vs Cost Visual Comparison Meter */}
                    <div className="pt-3 border-t border-slate-100 space-y-1.5">
                      <div className="flex justify-between text-xs text-slate-600">
                        <span className="font-semibold flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span> Cost: ₹{totalCost.toLocaleString()} ({activeSimRevenue > 0 ? Math.round((totalCost / activeSimRevenue) * 100) : 0}%)
                        </span>
                        <span className="font-semibold text-teal-700 flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span> Net Margin: ₹{activeSimProfit.toLocaleString()} ({activeSimRevenue > 0 ? Math.round((activeSimProfit / activeSimRevenue) * 100) : 0}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden flex">
                        <div
                          className="bg-slate-400 h-3 transition-all duration-300"
                          style={{ width: `${activeSimRevenue > 0 ? Math.min(100, (totalCost / activeSimRevenue) * 100) : 50}%` }}
                          title={`Cost ₹${totalCost.toLocaleString()}`}
                        />
                        <div
                          className="bg-teal-500 h-3 transition-all duration-300"
                          style={{ width: `${activeSimRevenue > 0 ? Math.max(0, (activeSimProfit / activeSimRevenue) * 100) : 50}%` }}
                          title={`Profit ₹${activeSimProfit.toLocaleString()}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* 3-Scenario Side-by-Side Comparison Matrix */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 text-blue-600" />
                        <span>All Scenarios Comparison Matrix</span>
                      </h4>
                      <span className="text-[11px] text-slate-500 font-mono">Sensitivity Stress Test</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className={`p-3.5 rounded-xl border transition ${
                        simScenario === 'normal' ? 'bg-blue-50/50 border-blue-400 ring-2 ring-blue-100' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="flex justify-between items-start mb-1.5">
                          <span className="text-xs font-bold text-slate-900">Baseline Model</span>
                          <span className="text-[10px] font-mono font-bold bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded">
                            +{totalCost > 0 ? Math.round((expectedProfit / totalCost) * 100) : 0}% ROI
                          </span>
                        </div>
                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex justify-between"><span>Yield:</span><span className="font-mono font-bold text-slate-900">{expectedYield} q</span></div>
                          <div className="flex justify-between"><span>Price:</span><span className="font-mono font-bold text-slate-900">₹{expectedPrice}/q</span></div>
                          <div className="flex justify-between"><span>Revenue:</span><span className="font-mono font-bold text-slate-900">₹{expectedRevenue.toLocaleString()}</span></div>
                          <div className="flex justify-between pt-1 border-t border-slate-200 text-teal-700 font-bold">
                            <span>Net Profit:</span>
                            <span className="font-mono">₹{expectedProfit.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className={`p-3.5 rounded-xl border transition ${
                        simScenario === 'weather' ? 'bg-amber-50/50 border-amber-400 ring-2 ring-amber-100' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="flex justify-between items-start mb-1.5">
                          <span className="text-xs font-bold text-amber-900">Weather Deficit</span>
                          <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                            +{adverseWeatherRoi}% ROI
                          </span>
                        </div>
                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex justify-between"><span>Yield:</span><span className="font-mono font-bold text-slate-900">{adverseWeatherYield} q (-20%)</span></div>
                          <div className="flex justify-between"><span>Price:</span><span className="font-mono font-bold text-slate-900">₹{expectedPrice}/q</span></div>
                          <div className="flex justify-between"><span>Revenue:</span><span className="font-mono font-bold text-slate-900">₹{adverseWeatherRevenue.toLocaleString()}</span></div>
                          <div className="flex justify-between pt-1 border-t border-slate-200 text-amber-700 font-bold">
                            <span>Net Profit:</span>
                            <span className="font-mono">₹{adverseWeatherProfit.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className={`p-3.5 rounded-xl border transition ${
                        simScenario === 'price' ? 'bg-rose-50/50 border-rose-400 ring-2 ring-rose-100' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <div className="flex justify-between items-start mb-1.5">
                          <span className="text-xs font-bold text-rose-900">Price Drop</span>
                          <span className="text-[10px] font-mono font-bold bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded">
                            +{adversePriceRoi}% ROI
                          </span>
                        </div>
                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex justify-between"><span>Yield:</span><span className="font-mono font-bold text-slate-900">{expectedYield} q</span></div>
                          <div className="flex justify-between"><span>Price:</span><span className="font-mono font-bold text-slate-900">₹{adversePriceRate}/q (-15%)</span></div>
                          <div className="flex justify-between"><span>Revenue:</span><span className="font-mono font-bold text-slate-900">₹{adversePriceRevenue.toLocaleString()}</span></div>
                          <div className="flex justify-between pt-1 border-t border-slate-200 text-rose-700 font-bold">
                            <span>Net Profit:</span>
                            <span className="font-mono">₹{adversePriceProfit.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Financial Assumptions & Agronomic Citations Box */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-slate-900">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <span>Financial Assumptions & Agronomic Sources</span>
                    </div>
                    <p className="leading-relaxed">
                      Calculated using <strong>TNAU Cost of Cultivation Scheme (Coimbatore)</strong> and <strong>AGMARKNET Thanjavur Regulated Market modal price series (2025–2026)</strong>.
                      Break-even realization accounts for direct farmgate operational expenses, certified hybrid seeds, machine rental, and Cauvery canal irrigation water duty.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. SOILWISE AI MODULE (MODULE B) */}
          {activeTab === 'soil' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Leaf className="w-6 h-6 text-teal-600" /> SoilWise Crop & Soil Intelligence
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Recommends high-yielding crops based on regional NPK levels, soil pH, and TNAU agronomic suitability.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider">
                    Soil Test Report (Thanjavur Soil Sample #THJ-409)
                  </h3>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Nitrogen (N): <strong className="text-teal-600">{soilN} kg/ha</strong></span>
                      <span className="font-mono text-slate-400">Target: 70-120</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={140}
                      value={soilN}
                      onChange={(e) => setSoilN(Number(e.target.value))}
                      className="w-full accent-teal-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Phosphorus (P): <strong className="text-teal-600">{soilP} kg/ha</strong></span>
                      <span className="font-mono text-slate-400">Target: 25-60</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={80}
                      value={soilP}
                      onChange={(e) => setSoilP(Number(e.target.value))}
                      className="w-full accent-teal-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Potassium (K): <strong className="text-teal-600">{soilK} kg/ha</strong></span>
                      <span className="font-mono text-slate-400">Target: 30-70</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={90}
                      value={soilK}
                      onChange={(e) => setSoilK(Number(e.target.value))}
                      className="w-full accent-teal-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Soil pH: <strong className="text-blue-600">{soilPh}</strong></span>
                      <span className="font-mono text-slate-400">Scale: 4.5 - 9.0</span>
                    </div>
                    <input
                      type="range"
                      min={4.5}
                      max={9.0}
                      step={0.1}
                      value={soilPh}
                      onChange={(e) => setSoilPh(Number(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleRecommend}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-xl font-bold text-sm transition shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <Leaf className="w-4 h-4" /> Run SoilWise Recommendation
                  </button>
                </div>

                <div className="flex flex-col justify-center">
                  {recommendedCrop ? (
                    <div className="bg-white border-2 border-teal-100 rounded-2xl p-6 space-y-3 relative shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200 font-mono">
                          Optimal Crop Match
                        </span>
                        <span className="text-sm font-bold font-mono text-teal-700">
                          {Math.round(recommendedCrop.conf * 100)}% Confidence
                        </span>
                      </div>
                      <h3 className="text-3xl font-extrabold text-slate-900">{recommendedCrop.name}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{recommendedCrop.reason}</p>
                    </div>
                  ) : (
                    <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 bg-slate-50/50">
                      <Leaf className="w-10 h-10 mx-auto mb-2 text-slate-400" />
                      <p className="text-sm text-slate-600">Click "Run SoilWise Recommendation" to evaluate current soil parameters.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 4. HARVESTGUARD AI SURPLUS OPTIMIZATION (MODULE C) */}
          {activeTab === 'harvest' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-blue-600" /> HarvestGuard AI — Harvest Forecast & Surplus Management
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Pre-harvest yield estimation, warehouse storage logistics, and committed buyer matching to prevent farmgate distress.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-mono font-semibold border border-teal-200">
                  Pre-Harvest Protection Active
                </span>
              </div>

              {/* Harvest Intake & Parameter Controls */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
                <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider">
                  Plot Harvest Registry & Commitment Accounting
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-600 mb-1 font-semibold">Cultivated Crop</label>
                    <input
                      type="text"
                      readOnly
                      value="Paddy (CR 1009 Sub-1)"
                      className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1 font-semibold">Harvest Area (Acres)</label>
                    <input
                      type="number"
                      readOnly
                      value={5.0}
                      className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1 font-semibold">Expected Harvest Date</label>
                    <input
                      type="date"
                      defaultValue="2027-02-15"
                      className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono text-blue-600 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1 font-semibold">Est. Yield (Quintals)</label>
                    <input
                      type="number"
                      readOnly
                      value={125}
                      className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-teal-700"
                    />
                  </div>
                </div>

                {/* Buyer Commitments Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-1">
                    <span className="text-[10px] text-blue-700 block uppercase font-mono font-semibold">Confirmed Pre-Orders</span>
                    <span className="text-xl font-bold text-blue-900 font-mono">80.0 Quintals</span>
                    <p className="text-[11px] text-slate-600">Kavitha Agro Traders (FPO Contract #KA-92)</p>
                  </div>

                  <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-200 space-y-1">
                    <span className="text-[10px] text-teal-700 block uppercase font-mono font-semibold">Warehouse Storage Lot</span>
                    <span className="text-xl font-bold text-teal-900 font-mono">45.0 Quintals</span>
                    <p className="text-[11px] text-slate-600">TNWC Thanjavur Central (Pledge Loan Eligible)</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[10px] text-slate-500 block uppercase font-mono font-semibold">Distress Surplus Risk</span>
                    <span className="text-xl font-bold text-emerald-600 font-mono">0.0 Quintals (0%)</span>
                    <p className="text-[11px] text-emerald-700 font-medium">100% Volume Covered Before Harvest</p>
                  </div>
                </div>

                {/* Storage & Transport Cost Feasibility */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900">Logistics & Holding Cost Protection</h4>
                    <p className="text-slate-600">
                      Estimated Transport: <strong className="text-slate-900">₹1,750</strong> (18 km to Thanjavur Mandi) • 
                      Storage Fee: <strong className="text-slate-900">₹2,700 / month</strong> (45q @ ₹60/q/month)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('marketplace')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-bold transition flex items-center gap-1.5 flex-shrink-0 cursor-pointer shadow-xs"
                  >
                    <Truck className="w-4 h-4" />
                    <span>View Buyer Procurement Offers</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 5. MARKETMIND AI MANDI TRACKER (MODULE D) */}
          {activeTab === 'market' && (
            <MarketMindView language={language} onNavigateTab={(tab) => setActiveTab(tab)} />
          )}

          {/* 6. TRACEFARM QR (MODULE E) */}
          {activeTab === 'traceability' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <QrCode className="w-6 h-6 text-blue-600" /> TraceFarm Produce Traceability
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  End-to-end farmgate traceability. Scan the QR code to verify crop provenance, harvest date, and pesticide compliance.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200">
                  <QRCode value="https://agrinexus.tn.gov.in/verify/TN-THJ-2026-B108" size={160} />
                </div>
                <div className="space-y-2 text-sm text-slate-600">
                  <p className="font-bold text-base text-slate-900">Batch Code: TN-THJ-2026-B108</p>
                  <p><strong>Farm Origin:</strong> Cauvery Delta Farm, Thanjavur District</p>
                  <p><strong>Grower:</strong> Rajesh Kumar (TNAU Verified Producer #TN-THJ-8921)</p>
                  <p><strong>Crop & Variety:</strong> Paddy (CR 1009 / Ponni Samba)</p>
                  <p><strong>Harvest Window:</strong> October 2026</p>
                  <p className="text-teal-700 font-semibold flex items-center gap-1.5 pt-1">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" /> TNAU Good Agricultural Practices (GAP) Certified
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 7. VIVASAYI ASSISTANT (MODULE F) */}
          {activeTab === 'assistant' && (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4 flex flex-col h-[640px]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-xs">
                      <MessageSquare className="w-5 h-5" />
                    </span>
                    <span>{language === 'ta' ? 'விவசாயி AI குரல் & உரையாடல் உதவியாளர்' : 'Vivasayi AI Voice & Multimodal Assistant'}</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {language === 'ta'
                      ? 'மண் பரிசோதனை, பயிர் திட்டமிடல், உரம், பூச்சி மேலாண்மை, விதை ரகங்கள் மற்றும் மண்டி விலைகளை தமிழில் கேட்டு தெரிந்து கொள்ளுங்கள்.'
                      : 'Ask in English or தமிழ் regarding soil health, crop recommendations, fertilizer doses, pest management, and mandi rates.'}
                  </p>
                </div>
                
                {/* Voice Status Pill */}
                <div className="flex items-center gap-2">
                  {isSpeaking && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold animate-pulse">
                      <Volume2 className="w-3.5 h-3.5 text-teal-600" />
                      <span>{language === 'ta' ? 'விவசாயி பேசுகிறார்...' : 'Vivasayi Speaking...'}</span>
                      <button
                        type="button"
                        onClick={stopVoice}
                        className="ml-1 text-[10px] text-teal-900 underline cursor-pointer"
                      >
                        {language === 'ta' ? 'நிறுத்து' : 'Stop'}
                      </button>
                    </div>
                  )}
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 flex items-center gap-1">
                    <Mic className="w-3.5 h-3.5 text-blue-600" />
                    {language === 'ta' ? 'தமிழ் குரல் ஆதரவு' : 'Tamil & English Voice'}
                  </span>
                </div>
              </div>

              {/* Quick Query Chips */}
              <div className="flex flex-wrap gap-2 text-xs">
                {currentUser.role === 'BUYER' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleSendChat('What produce batches are available for direct purchase?')}
                      className="px-3 py-1 rounded-full bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-700 transition cursor-pointer font-medium"
                    >
                      🌾 Available Produce Batches
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('Explain OR-Tools allocation solver logic and freight savings')}
                      className="px-3 py-1 rounded-full bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-700 transition cursor-pointer font-medium"
                    >
                      ⚡ OR-Tools GLOP Solver Logic
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('What is the transport freight rate per quintal per km?')}
                      className="px-3 py-1 rounded-full bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-700 transition cursor-pointer font-medium"
                    >
                      🚚 Freight Cost Benchmark (₹1.20/km/q)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('What is current modal price for Paddy in Thanjavur?')}
                      className="px-3 py-1 rounded-full bg-slate-100 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-700 transition cursor-pointer font-medium"
                    >
                      📊 Paddy Modal Price Today
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleSendChat('எந்த பயிர் என் நிலத்திற்கு உகந்தது?')}
                      className="px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 transition cursor-pointer font-bold text-xs flex items-center gap-1"
                    >
                      🌾 எந்த பயிர் உகந்தது? (Crop Recommendation)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('டெல்டா சம்பா நெல் உரம் அளவு என்ன?')}
                      className="px-3 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800 transition cursor-pointer font-bold text-xs flex items-center gap-1"
                    >
                      🧪 உர அளவு (NPK Dose)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('தஞ்சாவூர் இன்றைய நெல் விலை என்ன?')}
                      className="px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 transition cursor-pointer font-bold text-xs flex items-center gap-1"
                    >
                      📊 நெல் விலை (Mandi Rate)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('சான்றளிக்கப்பட்ட விதை எங்கு வாங்குவது?')}
                      className="px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 transition cursor-pointer font-bold text-xs flex items-center gap-1"
                    >
                      🌱 விதை ரகங்கள் (TNAU Seeds)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('நெல் குலை நோய் கட்டுப்பாடு முறை என்ன?')}
                      className="px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 transition cursor-pointer font-bold text-xs flex items-center gap-1"
                    >
                      🛡️ குலை நோய் மருந்து (Pest Control)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSendChat('பிரதமர் பயிர் காப்பீட்டுத் திட்டம் பற்றி கூறுங்கள்')}
                      className="px-3 py-1.5 rounded-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-800 transition cursor-pointer font-bold text-xs flex items-center gap-1"
                    >
                      💰 பயிர் காப்பீடு (PMFBY Scheme)
                    </button>
                  </>
                )}
              </div>

              {/* Message History */}
              <div className="flex-1 bg-slate-50/70 p-4 rounded-2xl border border-slate-200 overflow-y-auto space-y-3">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                        m.sender === 'user'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-800 shadow-xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="leading-relaxed flex-1">{m.text}</p>
                        {m.sender === 'ai' && (
                          <button
                            type="button"
                            onClick={() => speakVoice(m.text)}
                            className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-blue-600 transition cursor-pointer shrink-0"
                            title={language === 'ta' ? 'குரலில் மீண்டும் கேளுங்கள்' : 'Listen again'}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-100 text-[10px]">
                        <span className={`font-semibold ${m.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>
                          {m.sender === 'user' ? 'You (Farmer)' : 'விவசாயி AI Assistant'}
                        </span>
                        <span className={`font-medium ${m.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>
                          {m.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="space-y-2">
                {isListening && (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold animate-pulse">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                    <span>{language === 'ta' ? 'குரல் கேட்கிறது... தயவுசெய்து உங்கள் கேள்வியைப் பேசவும் (Speak now)' : 'Listening... Speak your farming question now'}</span>
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={language === 'ta' ? 'விவசாய கேள்வியை இங்கு தட்டச்சு செய்யவும் அல்லது மைக் அழுத்தவும்...' : 'Type farming question or tap microphone to speak...'}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    className="flex-1 py-3 px-4 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleToggleVoiceInput}
                    className={`px-4 py-3 rounded-xl border flex items-center justify-center transition cursor-pointer shadow-xs ${
                      isListening
                        ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
                        : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200'
                    }`}
                    title={isListening ? 'Stop Listening' : 'Voice Input (தமிழ் / English Microphone)'}
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) stopVoice();
                      setIsVoiceEnabled(!isVoiceEnabled);
                    }}
                    className={`px-3 py-3 rounded-xl border flex items-center justify-center transition cursor-pointer ${
                      isVoiceEnabled
                        ? 'bg-slate-50 hover:bg-slate-100 text-blue-700 border-slate-200'
                        : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}
                    title={isVoiceEnabled ? 'Voice Output Enabled (ஒலி இயங்குகிறது)' : 'Voice Output Muted (ஒலி முடக்கப்பட்டது)'}
                  >
                    {isVoiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSendChat()}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-xl flex items-center gap-1.5 text-sm font-bold transition shadow-xs cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{language === 'ta' ? 'அனுப்பு' : 'Send'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 8. PRODUCE & SMART AGRI STORE MARKETPLACE (MODULE G) */}
          {activeTab === 'marketplace' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <ShoppingBag className="w-6 h-6 text-blue-600" /> Smart Agri Store & Produce Exchange
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Verified agricultural inputs, wholesale buyer procurement requirements, and farmgate direct sales.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 font-mono font-semibold">
                    ✓ Verified Sellers & Buyers
                  </span>
                </div>
              </div>

              {/* Section 1: Active Wholesale Buyer Procurement Contracts */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>Active Wholesale Buyer Procurement Matches (Cauvery Delta)</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-500 font-semibold">3 Pre-Verified Contracts</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 border-l-4 border-l-teal-500 shadow-2xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-50 text-teal-700 font-bold border border-teal-200">
                          Direct Contract Offer
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 mt-1.5">Kavitha Agro Traders</h4>
                        <p className="text-xs text-slate-500">Thanjavur & Trichy Mill Belt</p>
                      </div>
                      <span className="text-sm font-bold text-teal-700 font-mono">₹2,250 / q</span>
                    </div>
                    <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <div className="flex justify-between">
                        <span>Required Crop:</span>
                        <span className="text-slate-900 font-semibold">Samba Paddy (CR 1009)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lot Volume:</span>
                        <span className="text-teal-700 font-mono font-bold">80.0 Quintals</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Window:</span>
                        <span className="text-slate-700">Feb 15 - Feb 28, 2027</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert('Contract agreement draft downloaded! Ref: AGR-KAVITHA-2027-01')}
                      className="w-full py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white text-xs font-bold transition cursor-pointer shadow-xs"
                    >
                      Accept Procurement Offer
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 border-l-4 border-l-blue-500 shadow-2xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-200">
                          Export Lot Requirement
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 mt-1.5">Kaveri Modern Rice Mills</h4>
                        <p className="text-xs text-slate-500">Kumbakonam Processing Unit</p>
                      </div>
                      <span className="text-sm font-bold text-blue-700 font-mono">₹2,340 / q</span>
                    </div>
                    <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <div className="flex justify-between">
                        <span>Required Crop:</span>
                        <span className="text-slate-900 font-semibold">Fine Grain BPT 5204</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lot Volume:</span>
                        <span className="text-blue-700 font-mono font-bold">100.0 Quintals</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Window:</span>
                        <span className="text-slate-700">Immediate Intake</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert('Contract inquiry submitted to Kaveri Modern Rice Mills!')}
                      className="w-full py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold transition cursor-pointer"
                    >
                      Submit Supply Inquiry
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 border-l-4 border-l-amber-500 shadow-2xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold border border-amber-200">
                          Poultry Feed Buyer
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 mt-1.5">Shree Balaji Agro Feed</h4>
                        <p className="text-xs text-slate-500">Namakkal / Madurai Depot</p>
                      </div>
                      <span className="text-sm font-bold text-amber-700 font-mono">₹2,050 / q</span>
                    </div>
                    <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <div className="flex justify-between">
                        <span>Required Crop:</span>
                        <span className="text-slate-900 font-semibold">Hybrid Yellow Maize (CO 6)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lot Volume:</span>
                        <span className="text-amber-700 font-mono font-bold">150.0 Quintals</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Window:</span>
                        <span className="text-slate-700">Continuous Monthly</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert('Feed buyer commitment connected!')}
                      className="w-full py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition cursor-pointer"
                    >
                      Connect with Feed Processor
                    </button>
                  </div>
                </div>
              </div>

              {/* Section 2: Verified Smart Agri Store (Direct Input Products) */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-teal-600" />
                    <span>Smart Agri Store — Certified Agricultural Inputs (Real Authorized Sellers)</span>
                  </h3>
                  <span className="text-xs font-mono text-teal-700 font-semibold">Subsidized Rates</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-2xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 font-mono">
                        Foundation Grade Seed
                      </span>
                      <h3 className="font-bold text-slate-900 mt-2.5 text-sm">Certified CR 1009 Sub-1 Samba Paddy Seeds</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Cauvery Delta Seed Society • Thanjavur (Govt. Regd.)</p>
                      <p className="text-[11px] text-slate-400 mt-2 italic">Submergence flood survival genetics with 98% germination rate.</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                      <span className="font-bold text-teal-700 text-sm font-mono">₹1,050 / 25kg</span>
                      <button
                        type="button"
                        onClick={() => alert('Order request routed to Cauvery Delta Seed Society (Thanjavur)!')}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-xs"
                      >
                        Order Direct
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-2xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-mono">
                        Official Fertilizer
                      </span>
                      <h3 className="font-bold text-slate-900 mt-2.5 text-sm">KRIBHCO Neem Coated Urea (46% N)</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Sri Murugan Agri Inputs • Thanjavur North</p>
                      <p className="text-[11px] text-slate-400 mt-2 italic">Encapsulated slow-release nitrogen minimizing volatilization in clay soils.</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                      <span className="font-bold text-teal-700 text-sm font-mono">₹266 / 45kg bag</span>
                      <button
                        type="button"
                        onClick={() => alert('Order routed to Sri Murugan Agri Inputs!')}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-xs"
                      >
                        Order Direct
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-2xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 font-mono">
                        TNAU Bio-Consortium
                      </span>
                      <h3 className="font-bold text-slate-900 mt-2.5 text-sm">TNAU Bio-NPK Consortium (Azospirillum + Phospho)</h3>
                      <p className="text-xs text-slate-500 mt-0.5">TNAU Research Center Outlet • Aduthurai</p>
                      <p className="text-[11px] text-slate-400 mt-2 italic">Fixes 25kg N naturally and mobilizes native soil phosphorus.</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                      <span className="font-bold text-teal-700 text-sm font-mono">₹240 / 800g pack</span>
                      <button
                        type="button"
                        onClick={() => alert('Order routed to TNAU Aduthurai Center!')}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition cursor-pointer shadow-xs"
                      >
                        Order Direct
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 9. BUYER PROCUREMENT HUB */}
          {activeTab === 'buyer_dashboard' && (
            <BuyerProcurementHub
              language={language}
              currentUser={currentUser}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* 10. BUYER OR-TOOLS ALLOCATION (GLOP LP) */}
          {activeTab === 'buyer_allocation' && (
            <BuyerAllocationOptimizer
              language={language}
              currentUser={currentUser}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {/* 11. ADMIN PLATFORM COMMAND CENTER */}
          {activeTab === 'admin_dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200 gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Shield className="w-7 h-7 text-purple-600" /> Platform Administration Command Center
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    AgriNexus AI System Status & Academic Governance • TNAU Agritech Integration
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full border border-teal-200 font-mono">
                  <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span> All Services Operational
                </span>
              </div>

              {/* Admin Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <p className="text-xs font-semibold text-slate-500 uppercase">PostgreSQL Tables</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">30 Tables</p>
                  <p className="text-xs text-teal-700 mt-1 font-semibold">V1 & V2 Migrations Active</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Spring Boot Port</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">Port 8085</p>
                  <p className="text-xs text-blue-700 mt-1 font-semibold">Swagger API Active</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <p className="text-xs font-semibold text-slate-500 uppercase">FastAPI ML Engine</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">Port 8001</p>
                  <p className="text-xs text-teal-700 mt-1 font-semibold">3 ML Models Preloaded</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Mandi Feeds</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">9 Mandis</p>
                  <p className="text-xs text-amber-700 mt-1 font-semibold">Tamil Nadu Regulated Markets</p>
                </div>
              </div>

              {/* System Architecture */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-3">
                  AgriNexus 3-Tier Enterprise Architecture
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
                    <p className="font-bold text-blue-700">1. Client Tier</p>
                    <p className="text-slate-900 mt-1 font-semibold">React 19 + Vite + Tailwind CSS (Port 5173)</p>
                    <p className="text-slate-500 text-[11px] mt-1">Responsive light agtech dashboard with bilingual UI.</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
                    <p className="font-bold text-teal-700">2. Business Tier</p>
                    <p className="text-slate-900 mt-1 font-semibold">Spring Boot 3.3.4 (Java 17, Port 8085)</p>
                    <p className="text-slate-500 text-[11px] mt-1">JWT Security, JPA Auditing, Flyway, REST APIs & Swagger UI.</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
                    <p className="font-bold text-purple-700">3. Intelligence & Data Tier</p>
                    <p className="text-slate-900 mt-1 font-semibold">Python FastAPI (Port 8001) + PostgreSQL 18</p>
                    <p className="text-slate-500 text-[11px] mt-1">Random Forest classifier/regressor & OR-Tools GLOP optimizer.</p>
                  </div>
                </div>
              </div>

              {/* Sampurna Pilot Evidence and Impact Report */}
              <SampurnaImpactPanel />

            </div>
          )}

          {/* 12. ADMIN USERS & ROLE REGISTRY */}
          {activeTab === 'admin_users' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <User className="w-6 h-6 text-purple-600" /> Platform User & Role Registry
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">Seeded database users with role-based access control (RBAC)</p>
                </div>
                <span className="text-xs bg-teal-50 text-teal-700 font-semibold px-2.5 py-1 rounded-full border border-teal-200 font-mono">
                  BCrypt Hashed Passwords
                </span>
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Username</th>
                      <th className="px-4 py-3">Full Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {DEMO_ACCOUNTS.map((acc) => (
                      <tr key={acc.id} className="hover:bg-slate-50/70 transition">
                        <td className="px-4 py-3 font-mono font-semibold text-slate-900">{acc.username}</td>
                        <td className="px-4 py-3 font-medium text-slate-900">{acc.name}</td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-500">{acc.email}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${acc.badgeBg}`}>
                            {acc.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 text-teal-700 text-xs font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Active
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => authenticateUser(acc)}
                            className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-semibold transition cursor-pointer border border-blue-200"
                          >
                            Switch to this User
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 13. ADMIN ML HEALTH */}
          {activeTab === 'admin_ml' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Sprout className="w-6 h-6 text-teal-600" /> FastAPI Machine Learning Service Health
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Microservice Status at <code className="font-mono bg-slate-100 px-2 py-0.5 rounded text-xs text-blue-600 font-semibold">http://localhost:8001</code>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <p className="text-xs font-bold text-blue-600 uppercase">Crop Recommendation</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">Random Forest</p>
                  <p className="text-xs text-slate-500 mt-2">Endpoint: <code className="font-mono text-blue-600">/predict-crop</code></p>
                  <p className="text-xs text-teal-700 mt-1 flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Preloaded & Ready
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <p className="text-xs font-bold text-teal-600 uppercase">Yield Estimation</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">Random Forest Regressor</p>
                  <p className="text-xs text-slate-500 mt-2">Endpoint: <code className="font-mono text-teal-600">/predict-yield</code></p>
                  <p className="text-xs text-teal-700 mt-1 flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Preloaded & Ready
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
                  <p className="text-xs font-bold text-purple-600 uppercase">Surplus Allocation</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">OR-Tools LP (GLOP)</p>
                  <p className="text-xs text-slate-500 mt-2">Endpoint: <code className="font-mono text-purple-600">/optimize-allocation</code></p>
                  <p className="text-xs text-teal-700 mt-1 flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> Preloaded & Ready
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex justify-between items-center">
                <div>
                  <p className="font-bold text-slate-900 text-sm">Interactive API Documentation</p>
                  <p className="text-xs text-slate-500">FastAPI Swagger UI & OpenAPI Specification</p>
                </div>
                <a
                  href="http://localhost:8001/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-xs"
                >
                  Open FastAPI Docs (Port 8001)
                </a>
              </div>
            </div>
          )}

          {/* 14. ACADEMIC MODEL EVALUATION DASHBOARD */}
          {activeTab === 'evaluation' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-6 h-6 text-blue-600" /> Academic Model Evaluation Dashboard
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Evaluation metrics, cross-validation scores, and data source provenance for final-year project academic review.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 text-center shadow-xs">
                  <p className="text-xs text-slate-500 font-semibold uppercase">Crop Recommendation</p>
                  <p className="text-3xl font-extrabold text-blue-600 mt-1 font-mono">94.2%</p>
                  <p className="text-xs text-slate-500 mt-1">Random Forest Classifier (F1: 0.93)</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-5 text-center shadow-xs">
                  <p className="text-xs text-slate-500 font-semibold uppercase">Yield Estimation</p>
                  <p className="text-3xl font-extrabold text-teal-600 mt-1 font-mono">0.89 R²</p>
                  <p className="text-xs text-slate-500 mt-1">Random Forest Regressor (RMSE: 3.1 q)</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-5 text-center shadow-xs">
                  <p className="text-xs text-slate-500 font-semibold uppercase">Buyer Allocation</p>
                  <p className="text-3xl font-extrabold text-purple-600 mt-1 font-mono">100%</p>
                  <p className="text-xs text-slate-500 mt-1">OR-Tools Linear Optimization (GLOP)</p>
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2">
                <p className="font-bold text-slate-900">Dataset Provenance & Scientific Disclosures:</p>
                <p>1. <strong className="text-blue-700">Crop Model:</strong> Trained on Tamil Nadu regional crop parameters adhering to TNAU Agritech Portal guidelines.</p>
                <p>2. <strong className="text-teal-700">Price Data:</strong> Calibrated with historical market arrivals from Agmarknet Tamil Nadu Mandis.</p>
                <p>3. <strong className="text-purple-700">Academic Note:</strong> Demonstrates connected decision pipeline from soil testing → crop selection → yield simulation → break-even profit → harvest surplus prevention.</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* In-App Account Switcher Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2 text-white">
                  <Lock className="w-5 h-5 text-white" /> AgriNexus Account Switcher
                </h3>
                <p className="text-xs text-blue-100 mt-0.5">Switch active user role or sign into another account</p>
              </div>
              <button
                type="button"
                onClick={() => setIsLoginModalOpen(false)}
                className="text-white/80 hover:text-white text-xl font-bold px-2 py-1 cursor-pointer transition"
              >
                &times;
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">1-Click Demo Profiles</p>
                <div className="space-y-2.5">
                  {DEMO_ACCOUNTS.map((acc) => {
                    const isSelected = currentUser.id === acc.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => handleSelectDemoAccount(acc)}
                        className={`w-full flex items-center justify-between p-3 rounded-2xl border transition text-left cursor-pointer ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/30'
                            : 'border-slate-200 hover:border-blue-300 bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-9 h-9 rounded-full ${acc.badgeBg} flex items-center justify-center font-bold text-white text-xs shadow-xs`}>
                            {acc.avatar}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-sm">{acc.name}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${acc.badgeBg}`}>
                                {acc.role}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">{acc.email}</p>
                          </div>
                        </div>
                        {isSelected && (
                          <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200 flex items-center gap-1 font-mono">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsLoginModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => { setIsLoginModalOpen(false); handleLogout(); }}
                  className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-sm font-semibold transition cursor-pointer border border-rose-200"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Vivasayi AI Voice Assistant Action Pill */}
      {activeTab !== 'assistant' && (
        <button
          type="button"
          onClick={() => setActiveTab('assistant')}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-600 via-teal-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2.5 group cursor-pointer border-2 border-white/40 ring-4 ring-blue-500/20 active:scale-95"
          title="Open Vivasayi AI Voice Assistant (விவசாயி குரல் உதவியாளர்)"
        >
          <div className="relative flex items-center justify-center">
            <Mic className="w-5 h-5 text-white animate-pulse" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
          </div>
          <div className="text-left">
            <div className="font-extrabold text-xs tracking-wide flex items-center gap-1.5">
              <span>{language === 'ta' ? 'விவசாயி AI' : 'Vivasayi Voice AI'}</span>
              <span className="px-1.5 py-0.2 bg-white/20 rounded text-[9px] font-bold uppercase tracking-wider">
                {language === 'ta' ? 'குரல்' : 'Speak'}
              </span>
            </div>
            <p className="text-[10px] text-blue-100 hidden sm:block">
              {language === 'ta' ? 'கேளுங்கள் • பதில் பேசும்' : 'Tap to ask farming questions'}
            </p>
          </div>
        </button>
      )}

      {/* Authenticated Workspace Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} AgriNexus AI Platform. All rights reserved.
      </footer>
    </div>
  );
}
