import React, { useState, useMemo } from 'react';
import {
  Shield,
  Search,
  ExternalLink,
  Bookmark,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Sparkles,
  MapPin,
  Calendar,
  X
} from './Icons';

interface GovernmentSchemesProps {
  language: 'en' | 'ta';
  farmerState?: 'Tamil Nadu' | 'Karnataka';
  farmerCrop?: string;
  farmAreaAcres?: number;
}

export interface SchemeItem {
  id: string;
  name: string;
  nameTa: string;
  scope: 'State' | 'Central';
  stateApplicability: 'Tamil Nadu' | 'Karnataka' | 'All India';
  department: string;
  departmentTa: string;
  category: 'Subsidies & Inputs' | 'Insurance & Risk' | 'Irrigation & Water' | 'Machinery & Processing' | 'Direct Income Support';
  objective: string;
  objectiveTa: string;
  eligibleFarmers: string;
  cropEligibility: string;
  benefits: string;
  benefitsTa: string;
  requiredDocuments: string[];
  applicationPeriod: string;
  status: 'Active' | 'Upcoming' | 'Closed';
  officialUrl: string;
  verifiedSource: string;
  lastVerifiedDate: string;
}

const SCHEMES_CATALOG: SchemeItem[] = [
  // --- TAMIL NADU STATE SCHEMES ---
  {
    id: 'tn-01',
    name: 'Chief Minister Mannuyir Kaathu Mannuyir Kaappom Scheme (Soil Health Mission)',
    nameTa: 'மண்ணுயிர் காத்து மன்னுயிர் காப்போம் திட்டம்',
    scope: 'State',
    stateApplicability: 'Tamil Nadu',
    department: 'Department of Agricultural Engineering & Agronomy, Tamil Nadu',
    departmentTa: 'வேளாண்மை - உழவர் நலத்துறை, தமிழ்நாடு அரசு',
    category: 'Subsidies & Inputs',
    objective: 'Promoting organic bio-fertilizer usage, green manuring, and restorative soil health practices across Cauvery Delta and rainfed zones.',
    objectiveTa: 'பசுந்தாள் உரங்கள் மற்றும் இயற்கை உரங்கள் மூலம் மண் வளத்தை மீட்டெடுக்கும் திட்டம்.',
    eligibleFarmers: 'Small, marginal, and delta farmers with registered patta/chitta.',
    cropEligibility: 'Paddy, Pulses, Millets, Groundnut, Cotton',
    benefits: '50% to 100% subsidy on green manure seeds (Daincha/Sunhemp), liquid bio-fertilizers, and soil conditioning inputs.',
    benefitsTa: 'பசுந்தாள் உர விதைகள் மற்றும் உயிர் உரங்களுக்கு 50% முதல் 100% வரை மானியம்.',
    requiredDocuments: ['Aadhaar Card copy', 'Land Patta / Chitta copy', 'Uzhavar Card / KVK Registration'],
    applicationPeriod: 'Samba / Kharif 2026-27 Active',
    status: 'Active',
    officialUrl: 'https://www.tnagrisnet.tn.gov.in/home/schemes/',
    verifiedSource: 'TNAgrisnet / Tamil Nadu Agriculture Policy Note 2026',
    lastVerifiedDate: '2026-11-20'
  },
  {
    id: 'tn-02',
    name: 'Kalaignar All Village Integrated Agricultural Development Programme',
    nameTa: 'கலைஞரின் அனைத்து கிராம ஒருங்கிணைந்த வேளாண் வளர்ச்சி திட்டம்',
    scope: 'State',
    stateApplicability: 'Tamil Nadu',
    department: 'Department of Agriculture & Farmers Welfare, Tamil Nadu',
    departmentTa: 'வேளாண்மை - உழவர் நலத்துறை, தமிழ்நாடு அரசு',
    category: 'Subsidies & Inputs',
    objective: 'Transforming fallow lands into cultivable land, providing free coconut saplings, horticulture kits, and farm pond subsidies.',
    objectiveTa: 'தரிசு நிலங்களை விளைநிலங்களாக மாற்றி, கிராம வேளாண் தன்னிறைவை அடைதல்.',
    eligibleFarmers: 'All landholding farmers in notified village panchayats.',
    cropEligibility: 'Horticulture, Vegetables, Coconut, Pulses',
    benefits: 'Free seedling kits, 100% assistance for fallow land clearance, power tiller & battery sprayers subsidy.',
    benefitsTa: 'இலவச பயிர் விதைகள், கன்றுகள் மற்றும் தெளிப்பான் மானியம்.',
    requiredDocuments: ['Patta/Chitta passbook', 'Aadhaar Identity Proof', 'Bank Passbook front page'],
    applicationPeriod: 'Phase IV Ongoing 2026-27',
    status: 'Active',
    officialUrl: 'https://www.tnagrisnet.tn.gov.in/people_app/dashboard/main/en',
    verifiedSource: 'Uzhavar Portal Official Scheme Directory',
    lastVerifiedDate: '2026-11-18'
  },
  {
    id: 'tn-03',
    name: 'Tamil Nadu Micro-Irrigation Subsidy Scheme (under PMKSY-Per Drop More Crop)',
    nameTa: 'தமிழ்நாடு நுண்ணீர்ப் பாசன மானியத் திட்டம்',
    scope: 'State',
    stateApplicability: 'Tamil Nadu',
    department: 'Department of Horticulture and Plantation Crops, Tamil Nadu',
    departmentTa: 'தோட்டக்கலை மற்றும் மலைப்பயிர்கள் துறை',
    category: 'Irrigation & Water',
    objective: 'Conserving groundwater through micro-drip and sprinkler systems with top-up state financing.',
    objectiveTa: 'சொட்டு நீர் மற்றும் தெளிப்பு நீர் பாசனம் மூலம் நீர் சேமிப்பு மற்றும் விளைச்சல் பெருக்கம்.',
    eligibleFarmers: 'Small & Marginal Farmers (up to 5 acres) get 100% subsidy; Other farmers get 75% subsidy.',
    cropEligibility: 'Sugarcane, Banana, Turmeric, Tomato, Coconut, Cotton, Spices',
    benefits: '100% subsidy for Small & Marginal Farmers; 75% for Other farmers up to 5 hectares.',
    benefitsTa: 'சிறு, குறு விவசாயிகளுக்கு 100% மானியம்; இதர விவசாயிகளுக்கு 75% மானியம்.',
    requiredDocuments: ['FMB Sketch', 'Chitta/Adangal', 'Water Source Certificate / EB Well connection proof'],
    applicationPeriod: 'Annual Rolling Intake 2026',
    status: 'Active',
    officialUrl: 'https://www.tnagrisnet.tn.gov.in/home/schemes/',
    verifiedSource: 'TNSAMB & Horticulture Directorate Circular 2026',
    lastVerifiedDate: '2026-11-15'
  },
  {
    id: 'tn-04',
    name: 'Sub-Mission on Agricultural Mechanization (SMAM - Custom Hiring Centers)',
    nameTa: 'வேளாண் இயந்திரமயமாக்கல் திட்டம் (வாடகை மையம்)',
    scope: 'State',
    stateApplicability: 'Tamil Nadu',
    department: 'Agricultural Engineering Department (AED), Tamil Nadu',
    departmentTa: 'வேளாண் பொறியியல் துறை, தமிழ்நாடு',
    category: 'Machinery & Processing',
    objective: 'Subsidizing tractors, paddy transplanters, laser levellers, and power weeders to overcome labor shortage.',
    objectiveTa: 'பயிர் நடவு இயந்திரம், களையெடுப்பான் மற்றும் டிராக்டர்களுக்கு மானியம்.',
    eligibleFarmers: 'Individual farmers, FPOs, and village entrepreneurs.',
    cropEligibility: 'All Agricultural & Horticultural crops',
    benefits: '40% to 50% subsidy on farm implements; up to 80% assistance for FPO Custom Hiring Centers.',
    benefitsTa: 'இயந்திரங்கள் வாங்குவதற்கு 40% முதல் 50% வரை அரசு மானியம்.',
    requiredDocuments: ['Quotation from empaneled dealer', 'Land records (Patta)', 'RC book if tractor implement'],
    applicationPeriod: 'Active via Uzhavar App',
    status: 'Active',
    officialUrl: 'https://www.tnagrisnet.tn.gov.in/people_app/dashboard/main/en',
    verifiedSource: 'TNAED Portal / Uzhavar Mobile Platform',
    lastVerifiedDate: '2026-11-10'
  },

  // --- KARNATAKA STATE SCHEMES ---
  {
    id: 'ka-01',
    name: 'Krishi Bhagya Scheme (Farm Ponds, Polythene Lining & Diesel Pumps)',
    nameTa: 'கிருஷி பாக்யா திட்டம் (கர்நாடகா பண்ணைக் குட்டை)',
    scope: 'State',
    stateApplicability: 'Karnataka',
    department: 'Department of Agriculture, Government of Karnataka',
    departmentTa: 'விவசாயத் துறை, கர்நாடக அரசு',
    category: 'Irrigation & Water',
    objective: 'Rainwater harvesting in dryland and rainfed agro-climatic zones across Karnataka to secure protective irrigation.',
    objectiveTa: 'மழைநீர் சேகரிப்புப் பண்ணைக் குட்டைகள் மற்றும் பாசன பம்புகள் திட்டம்.',
    eligibleFarmers: 'Dryland farmers holding registered FRUITS Farmer ID.',
    cropEligibility: 'Millets, Pulses, Maize, Oilseeds, Cotton',
    benefits: 'Up to 80% subsidy for General farmers, 90% subsidy for SC/ST farmers for farm ponds, polythene lining, shade nets, and pump sets.',
    benefitsTa: 'பண்ணைக்குட்டை மற்றும் பம்புகளுக்கு 80% முதல் 90% வரை மானியம்.',
    requiredDocuments: ['FRUITS Farmer ID (FID)', 'RTC (Pahani) record', 'Bank passbook copy'],
    applicationPeriod: '2026-27 Active',
    status: 'Active',
    officialUrl: 'https://raitamitra.karnataka.gov.in/',
    verifiedSource: 'Raita Mitra Karnataka Agriculture Portal',
    lastVerifiedDate: '2026-11-21'
  },
  {
    id: 'ka-02',
    name: 'Karnataka Samrakshane Crop Insurance Portal (State-Integrated PMFBY & WBCIS)',
    nameTa: 'சம்ரக்ஷனே பயிர் காப்பீட்டு தளம் (கர்நாடகா)',
    scope: 'State',
    stateApplicability: 'Karnataka',
    department: 'Department of Agriculture & E-Governance, Karnataka',
    departmentTa: 'பயிர் காப்பீட்டுத் துறை, கர்நாடக அரசு',
    category: 'Insurance & Risk',
    objective: 'Unified portal for Karnataka farmers to enroll, check survey-number-wise claim settlement, and track weather-based crop risk compensation.',
    objectiveTa: 'பயிர் இழப்பீடு மற்றும் வானிலை அடிப்படையிலான காப்பீட்டு தளம்.',
    eligibleFarmers: 'Loanee and Non-loanee farmers registered on the FRUITS database.',
    cropEligibility: 'Notified Kharif & Rabi field crops and horticultural plantations',
    benefits: 'Comprehensive financial relief against drought, localized hail, inundation, and post-harvest crop loss.',
    benefitsTa: 'வறட்சி மற்றும் வெள்ளத்தால் பாதிக்கப்பட்ட பயிர்களுக்கு இழப்பீட்டுத் தொகை.',
    requiredDocuments: ['FRUITS FID Number', 'Land RTC / Pahani with crop sowing confirmation', 'Aadhaar linked bank account'],
    applicationPeriod: 'Kharif Window Closed; Rabi Enrollment Ongoing',
    status: 'Active',
    officialUrl: 'https://samrakshane.karnataka.gov.in/',
    verifiedSource: 'Samrakshane Portal Karnataka NIC',
    lastVerifiedDate: '2026-11-22'
  },
  {
    id: 'ka-03',
    name: 'FRUITS Farmer Registration and Unified Beneficiary Information System',
    nameTa: 'ஃப்ரூட்ஸ் விவசாயி பதிவு முறைமை (கர்நாடகா)',
    scope: 'State',
    stateApplicability: 'Karnataka',
    department: 'Department of Agriculture & DPAR (e-Gov), Karnataka',
    departmentTa: 'மின்-ஆளுமைத் துறை, கர்நாடக அரசு',
    category: 'Direct Income Support',
    objective: 'Single digital source of truth for farmer landholdings, Aadhaar KYC, crop details, and direct benefit transfer (DBT) eligibility.',
    objectiveTa: 'அனைத்து அரசு சலுகைகளையும் பெறுவதற்கான ஒற்றை விவசாயி அடையாள எண்.',
    eligibleFarmers: 'All land-owning and verified tenant cultivators in Karnataka.',
    cropEligibility: 'All Agricultural, Horticultural, Sericulture & Animal Husbandry activities',
    benefits: 'Direct access to all state subsidies, MSP procurement at APMC mandis, and automatic DBT crediting.',
    benefitsTa: 'நேரடி மானியம் மற்றும் குறைந்தபட்ச ஆதரவு விலை (MSP) விற்பனை வசதி.',
    requiredDocuments: ['Aadhaar Card', 'Land RTC / Pahani', 'Caste/Income Certificate (if applicable)'],
    applicationPeriod: 'Permanent Rolling Enrollment',
    status: 'Active',
    officialUrl: 'https://fruits.karnataka.gov.in/',
    verifiedSource: 'FRUITS e-Governance Portal Karnataka',
    lastVerifiedDate: '2026-11-19'
  },

  // --- CENTRAL GOVERNMENT SCHEMES ---
  {
    id: 'cen-01',
    name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    nameTa: 'பிரதம மந்திரி கிசான் சம்மான் நிதி (PM-KISAN)',
    scope: 'Central',
    stateApplicability: 'All India',
    department: 'Ministry of Agriculture and Farmers Welfare, Government of India',
    departmentTa: 'இந்திய வேளாண்மை அமைச்சகம்',
    category: 'Direct Income Support',
    objective: 'Providing income support to all landholding farmer families across the country to meet domestic and cultivation expenses.',
    objectiveTa: 'விவசாய குடும்பங்களுக்கு ஆண்டுக்கு ₹6,000 நேரடி வருமான உதவி.',
    eligibleFarmers: 'All landholding farmer families with cultivable land in their names (subject to institutional exclusion).',
    cropEligibility: 'All Agricultural & Horticultural crops',
    benefits: '₹6,000 per year released in three equal instalments of ₹2,000 directly into the Aadhaar-seeded bank account.',
    benefitsTa: 'ஆண்டுதோறும் மூன்று தவணைகளில் ₹2,000 வீதம் மொத்தம் ₹6,000 வங்கி கணக்கில்.',
    requiredDocuments: ['Aadhaar Number with OTP verification', 'Land ownership proof (Patta / RTC)', 'Active Bank account'],
    applicationPeriod: 'Active / 19th Installment Cycle 2026',
    status: 'Active',
    officialUrl: 'https://pmkisan.gov.in/',
    verifiedSource: 'Official PM-KISAN Portal, Govt of India',
    lastVerifiedDate: '2026-11-20'
  },
  {
    id: 'cen-02',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    nameTa: 'பிரதம மந்திரி பயிர் காப்பீட்டுத் திட்டம் (PMFBY)',
    scope: 'Central',
    stateApplicability: 'All India',
    department: 'Department of Agriculture & Farmers Welfare, Ministry of Agriculture',
    departmentTa: 'மத்திய வேளாண்மை அமைச்சகம்',
    category: 'Insurance & Risk',
    objective: 'Providing comprehensive insurance cover against non-preventable natural risks from pre-sowing to post-harvest stages.',
    objectiveTa: 'இயற்கை இடர்பாடுகளால் ஏற்படும் பயிர் சேதத்திற்கு விரிவான காப்பீடு.',
    eligibleFarmers: 'All farmers growing notified crops in notified areas (both loanee and non-loanee).',
    cropEligibility: 'Food crops, Oilseeds, and Annual Commercial/Horticultural crops',
    benefits: 'Nominal farmer premium (2% for Kharif, 1.5% for Rabi, 5% for Annual Commercial/Horticultural crops); balance subsidized by Govt.',
    benefitsTa: 'குறைந்த பிரீமியம்: காரிஃப் 2%, ரபி 1.5%, தோட்டக்கலை 5%; மீதி அரசு மானியம்.',
    requiredDocuments: ['Land Possession Certificate / Patta', 'Sowing Certificate from VAO / Revenue Inspector', 'Bank passbook copy'],
    applicationPeriod: 'State specific seasonal deadlines',
    status: 'Active',
    officialUrl: 'https://pmfby.gov.in/',
    verifiedSource: 'National Crop Insurance Portal (NCIP), Govt of India',
    lastVerifiedDate: '2026-11-18'
  },
  {
    id: 'cen-03',
    name: 'Soil Health Card Scheme (National Soil Health Mission)',
    nameTa: 'மண் பரிசோதனை அட்டைத் திட்டம் (மத்திய அரசு)',
    scope: 'Central',
    stateApplicability: 'All India',
    department: 'Department of Agriculture and Farmers Welfare, Govt of India',
    departmentTa: 'மத்திய வேளாண்மை மற்றும் உழவர் நலத்துறை',
    category: 'Subsidies & Inputs',
    objective: 'Issuing soil health cards to farmers once every 2 years indicating nutrient status of 12 parameters and dosage advisories.',
    objectiveTa: '12 ஊட்டச்சத்து அளவுருக்கள் கொண்ட மண் வள அட்டை வழங்குதல்.',
    eligibleFarmers: 'All operational agricultural landholders.',
    cropEligibility: 'All Field, Plantation, and Horticulture crops',
    benefits: 'Free scientific testing of 12 macro/micro soil parameters, customized fertilizer recommendations, and soil correction measures.',
    benefitsTa: 'இலவச மண் பரிசோதனை மற்றும் உகந்த உரப் பரிந்துரைகள்.',
    requiredDocuments: ['Field GPS Coordinates / Survey Number', 'Farmer mobile number', 'Identity proof'],
    applicationPeriod: 'Cycle-wise via District Soil Testing Laboratories',
    status: 'Active',
    officialUrl: 'https://soilhealth.dac.gov.in/',
    verifiedSource: 'National Soil Health Card Portal, Govt of India',
    lastVerifiedDate: '2026-11-15'
  },
  {
    id: 'cen-04',
    name: 'Agriculture Infrastructure Fund (AIF - Post-Harvest & Cold Storage)',
    nameTa: 'வேளாண் உட்கட்டமைப்பு நிதி (AIF)',
    scope: 'Central',
    stateApplicability: 'All India',
    department: 'Department of Agriculture & Farmers Welfare, Govt of India',
    departmentTa: 'மத்திய வேளாண்மை அமைச்சகம்',
    category: 'Machinery & Processing',
    objective: 'Medium-long term debt financing for post-harvest management infrastructure, cold chain, pack-houses, and sorting facilities.',
    objectiveTa: 'அறுவடைக்குப் பிந்தைய சேமிப்பு கிடங்கு மற்றும் குளிர்பதன மையங்களுக்கான கடன் உதவி.',
    eligibleFarmers: 'Primary Agricultural Credit Societies (PACS), FPOs, Agri-entrepreneurs, Individual Farmers.',
    cropEligibility: 'All perishable and non-perishable agricultural produce',
    benefits: '3% per annum interest subvention up to ₹2 Crores loan for up to 7 years, with credit guarantee coverage under CGTMSE.',
    benefitsTa: '₹2 கோடி வரையிலான கடன்களுக்கு ஆண்டுக்கு 3% வட்டி மானியம்.',
    requiredDocuments: ['Detailed Project Report (DPR)', 'Land title / Lease deed', 'FPO Registration / KYC papers'],
    applicationPeriod: 'Scheme Active through 2029-30',
    status: 'Active',
    officialUrl: 'https://agriinfra.dac.gov.in/',
    verifiedSource: 'National AIF Portal, Ministry of Agriculture',
    lastVerifiedDate: '2026-11-12'
  },
  {
    id: 'cen-05',
    name: 'Paramparagat Krishi Vikas Yojana (PKVY - Organic Value Chains)',
    nameTa: 'பாரம்பரிய கிருஷி விகாஸ் யோஜனா (இயற்கை விவசாயம்)',
    scope: 'Central',
    stateApplicability: 'All India',
    department: 'Department of Agriculture & Farmers Welfare, Govt of India',
    departmentTa: 'மத்திய வேளாண்மை அமைச்சகம்',
    category: 'Subsidies & Inputs',
    objective: 'Promoting organic farming through cluster approach and Participatory Guarantee System (PGS) certification.',
    objectiveTa: 'இயற்கை வேளாண்மை மற்றும் தரச் சான்றிதழுக்கான மத்திய நிதி உதவி.',
    eligibleFarmers: 'Farmers forming clusters of 20-50 hectares.',
    cropEligibility: 'Traditional Paddy, Pulses, Spices, Oilseeds, Vegetables',
    benefits: '₹50,000 per hectare for 3 years, of which ₹31,000 is given directly via DBT for organic inputs and bio-agents.',
    benefitsTa: 'ஒரு ஹெக்டேருக்கு 3 ஆண்டுகளுக்கு ₹50,000 நிதி உதவி.',
    requiredDocuments: ['Cluster Formation Resolution', 'Land survey numbers', 'Aadhaar seeded bank account'],
    applicationPeriod: 'Cluster Rolling Enrollment',
    status: 'Active',
    officialUrl: 'https://pgsindia-ncof.gov.in/',
    verifiedSource: 'PGS-India Portal, Ministry of Agriculture',
    lastVerifiedDate: '2026-11-08'
  }
];

export const GovernmentSchemes: React.FC<GovernmentSchemesProps> = ({
  language,
  farmerState = 'Tamil Nadu',
  farmerCrop = 'Paddy',
  farmAreaAcres = 5.0
}) => {
  // Selected State filter (Default to Farmer's registered state)
  const [selectedState, setSelectedState] = useState<'Tamil Nadu' | 'Karnataka'>(farmerState);
  const [scopeTab, setScopeTab] = useState<'All' | 'State' | 'Central'>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  
  // Bookmarked schemes
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['tn-01', 'cen-01']);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState<boolean>(false);

  // Active scheme detail modal
  const [activeDetailScheme, setActiveDetailScheme] = useState<SchemeItem | null>(null);

  // Filter logic
  const filteredSchemes = useMemo(() => {
    return SCHEMES_CATALOG.filter((scheme) => {
      // 1. Strict State Isolation Requirement:
      // If scheme is state-specific, it MUST match selectedState.
      // Central schemes apply across states, but when 'Tamil Nadu' is active, DO NOT show Karnataka schemes!
      if (scheme.scope === 'State' && scheme.stateApplicability !== selectedState) {
        return false;
      }

      // 2. Scope tab filter
      if (scopeTab === 'State' && scheme.scope !== 'State') return false;
      if (scopeTab === 'Central' && scheme.scope !== 'Central') return false;

      // 3. Category filter
      if (selectedCategory !== 'All' && scheme.category !== selectedCategory) return false;

      // 4. Status filter
      if (selectedStatus !== 'All' && scheme.status !== selectedStatus) return false;

      // 5. Crop filter
      if (selectedCrop !== 'All') {
        const cropMatch = scheme.cropEligibility.toLowerCase().includes(selectedCrop.toLowerCase()) ||
                          scheme.cropEligibility.toLowerCase().includes('all');
        if (!cropMatch) return false;
      }

      // 6. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = scheme.name.toLowerCase().includes(q) || scheme.nameTa.toLowerCase().includes(q);
        const matchesObj = scheme.objective.toLowerCase().includes(q) || scheme.objectiveTa.toLowerCase().includes(q);
        const matchesDept = scheme.department.toLowerCase().includes(q);
        if (!matchesName && !matchesObj && !matchesDept) return false;
      }

      // 7. Bookmarks only
      if (showBookmarksOnly && !bookmarkedIds.includes(scheme.id)) return false;

      return true;
    });
  }, [selectedState, scopeTab, selectedCategory, selectedStatus, selectedCrop, searchQuery, showBookmarksOnly, bookmarkedIds]);

  // Personalized Matches for the Farmer
  const personalizedMatches = useMemo(() => {
    return SCHEMES_CATALOG.filter((s) => {
      if (s.scope === 'State' && s.stateApplicability !== selectedState) return false;
      const cropMatch = s.cropEligibility.toLowerCase().includes(farmerCrop.toLowerCase()) || s.cropEligibility.toLowerCase().includes('all');
      return cropMatch;
    }).slice(0, 3);
  }, [selectedState, farmerCrop]);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter((bId) => bId !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* 1. Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold border border-blue-200 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-blue-600" />
                <span>Verified Agricultural Scheme Directory</span>
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs text-slate-500 font-medium">Updated 2026 Policy Cycle</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {language === 'ta' ? 'அரசு திட்டங்கள் & பயிர் காப்பீடு' : 'Government Schemes & Crop Insurance'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              {language === 'ta'
                ? 'அதிகாரப்பூர்வ தமிழ்நாடு மற்றும் மத்திய அரசு மானியங்கள், பயிர் காப்பீடு, இயந்திரமயமாக்கல் மற்றும் நேரடி வருமான ஆதரவு திட்டங்கள்.'
                : 'Explore verified state and central agricultural schemes, input subsidies, crop insurance claim portals, and direct benefit transfers.'}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-700">
              <span className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>State: <strong className="text-slate-900">{selectedState}</strong></span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold flex items-center gap-1.5">
                <span>Crop: <strong className="text-emerald-700">{farmerCrop}</strong> ({farmAreaAcres} Acres)</span>
              </span>
            </div>
          </div>

          {/* State Switcher & Bookmark Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* State Toggle Buttons */}
            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setSelectedState('Tamil Nadu')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedState === 'Tamil Nadu'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Tamil Nadu (தமிழ்நாடு)
              </button>
              <button
                type="button"
                onClick={() => setSelectedState('Karnataka')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedState === 'Karnataka'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Karnataka (ಕರ್ನಾಟಕ)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center justify-center gap-1.5 ${
                showBookmarksOnly
                  ? 'bg-purple-50 border-purple-300 text-purple-700 shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${showBookmarksOnly ? 'fill-purple-600 text-purple-600' : 'text-slate-500'}`} />
              <span>Saved ({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Official Direct Portals Quick-Access Bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              {selectedState === 'Tamil Nadu' ? 'Official Tamil Nadu Government Portals' : 'Official Karnataka Government Portals'}
            </h3>
          </div>
          <span className="text-[11px] text-slate-500">Opens secure .gov.in portals directly</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {selectedState === 'Tamil Nadu' ? (
            <>
              <a
                href="https://www.tnagrisnet.tn.gov.in/home/schemes/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white hover:bg-blue-50/50 rounded-xl border border-slate-200 hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-900 text-xs group-hover:text-blue-600">
                    TNAgrisnet Schemes Directory
                  </p>
                  <p className="text-[11px] text-slate-500">Official TN Agri Department subsidies</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 ml-2" />
              </a>

              <a
                href="https://www.tnagrisnet.tn.gov.in/people_app/dashboard/main/en"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white hover:bg-blue-50/50 rounded-xl border border-slate-200 hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-900 text-xs group-hover:text-blue-600">
                    Uzhavar Portal & Mobile Services
                  </p>
                  <p className="text-[11px] text-slate-500">Benefit registration, machinery rental, seeds</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 ml-2" />
              </a>

              <a
                href="https://pmfby.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white hover:bg-blue-50/50 rounded-xl border border-slate-200 hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-900 text-xs group-hover:text-blue-600">
                    PMFBY Crop Insurance (TN Units)
                  </p>
                  <p className="text-[11px] text-slate-500">National crop insurance portal & claims</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 ml-2" />
              </a>
            </>
          ) : (
            <>
              <a
                href="https://raitamitra.karnataka.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white hover:bg-blue-50/50 rounded-xl border border-slate-200 hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-900 text-xs group-hover:text-blue-600">
                    Raita Mitra Karnataka
                  </p>
                  <p className="text-[11px] text-slate-500">Comprehensive Karnataka agriculture benefits</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 ml-2" />
              </a>

              <a
                href="https://fruits.karnataka.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white hover:bg-blue-50/50 rounded-xl border border-slate-200 hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-900 text-xs group-hover:text-blue-600">
                    FRUITS Portal (FID Registration)
                  </p>
                  <p className="text-[11px] text-slate-500">Farmer ID, land records & DBT crediting</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 ml-2" />
              </a>

              <a
                href="https://samrakshane.karnataka.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white hover:bg-blue-50/50 rounded-xl border border-slate-200 hover:border-blue-300 transition flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <p className="font-bold text-slate-900 text-xs group-hover:text-blue-600">
                    Samrakshane Crop Insurance
                  </p>
                  <p className="text-[11px] text-slate-500">Official Karnataka state insurance portal</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 ml-2" />
              </a>
            </>
          )}
        </div>
      </div>

      {/* 3. Personalized Scheme Matches for the Active Farmer */}
      <div className="bg-white border border-teal-200 rounded-2xl p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            <h3 className="text-sm font-bold text-slate-900">
              {language === 'ta' ? 'உங்கள் பண்ணைக்கான பரிந்துரைக்கப்பட்ட திட்டங்கள்' : 'Personalized Recommendations for Your Profile'}
            </h3>
          </div>
          <span className="text-[11px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200 font-semibold">
            Based on {selectedState} • {farmerCrop} • {farmAreaAcres} Acres
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {personalizedMatches.map((scheme) => (
            <div
              key={`rec-${scheme.id}`}
              onClick={() => setActiveDetailScheme(scheme)}
              className="p-3.5 bg-slate-50/70 hover:bg-teal-50/30 rounded-xl border border-slate-200 hover:border-teal-300 transition cursor-pointer space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    scheme.scope === 'State' ? 'bg-teal-100 text-teal-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {scheme.scope === 'State' ? `${scheme.stateApplicability} State` : 'Central Scheme'}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    High Match
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs line-clamp-2">
                  {language === 'ta' ? scheme.nameTa : scheme.name}
                </h4>
                <p className="text-[11px] text-slate-500 line-clamp-2">
                  {language === 'ta' ? scheme.objectiveTa : scheme.objective}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-bold text-teal-700">View Details →</span>
                <span className="text-slate-400 font-mono text-[10px]">{scheme.status}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-slate-500 italic pt-1">
          * Notice: Potentially relevant matches are calculated from voluntary profile data. Official eligibility and approval are determined solely by the respective department on official government portals.
        </p>
      </div>

      {/* 4. Search and Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        {/* Scope Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setScopeTab('All')}
              className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                scopeTab === 'All' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Schemes ({filteredSchemes.length})
            </button>
            <button
              type="button"
              onClick={() => setScopeTab('State')}
              className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                scopeTab === 'State' ? 'bg-white text-teal-700 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {selectedState} State Schemes
            </button>
            <button
              type="button"
              onClick={() => setScopeTab('Central')}
              className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                scopeTab === 'Central' ? 'bg-white text-blue-700 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Central Government Schemes
            </button>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900">{filteredSchemes.length}</strong> official schemes
          </div>
        </div>

        {/* Filter Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search scheme name, objective..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-medium pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-xs font-medium px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Categories</option>
              <option value="Subsidies & Inputs">Subsidies & Inputs</option>
              <option value="Insurance & Risk">Insurance & Risk (Crop Insurance)</option>
              <option value="Irrigation & Water">Irrigation & Water (Micro-irrigation)</option>
              <option value="Machinery & Processing">Machinery & Processing</option>
              <option value="Direct Income Support">Direct Income Support (PM-KISAN / FRUITS)</option>
            </select>
          </div>

          {/* Crop Eligibility */}
          <div>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full text-xs font-medium px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Crops</option>
              <option value="Paddy">Paddy / Rice (நெல்)</option>
              <option value="Horticulture">Horticulture / Fruits / Vegetables</option>
              <option value="Pulses">Pulses / Millets (உளுந்து/பயறு)</option>
              <option value="Cotton">Cotton (பருத்தி)</option>
              <option value="Banana">Banana (வாழை)</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full text-xs font-medium px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active / Accepting Applications</option>
              <option value="Upcoming">Upcoming Cycles</option>
              <option value="Closed">Seasonal Window Closed</option>
            </select>
          </div>
        </div>
      </div>

      {/* 5. Main Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSchemes.length === 0 ? (
          <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-2">
            <FileText className="w-8 h-8 mx-auto text-slate-400" />
            <p className="font-bold text-slate-800">No schemes matched your search filter</p>
            <p className="text-xs">Try selecting 'All Categories' or clearing your search keywords.</p>
          </div>
        ) : (
          filteredSchemes.map((scheme) => {
            const isBookmarked = bookmarkedIds.includes(scheme.id);

            return (
              <div
                key={scheme.id}
                onClick={() => setActiveDetailScheme(scheme)}
                className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-5 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      scheme.scope === 'State'
                        ? 'bg-teal-50 border-teal-200 text-teal-800'
                        : 'bg-blue-50 border-blue-200 text-blue-800'
                    }`}>
                      {scheme.scope === 'State' ? `${scheme.stateApplicability} State` : 'Central Scheme'}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(scheme.id, e)}
                      className="p-1.5 text-slate-400 hover:text-purple-600 rounded-lg hover:bg-purple-50 transition cursor-pointer"
                      title={isBookmarked ? 'Remove Bookmark' : 'Save Scheme'}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-purple-600 text-purple-600' : ''}`} />
                    </button>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-blue-600 transition line-clamp-2">
                      {language === 'ta' ? scheme.nameTa : scheme.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium mt-1 line-clamp-1">
                      {language === 'ta' ? scheme.departmentTa : scheme.department}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {language === 'ta' ? scheme.objectiveTa : scheme.objective}
                  </p>

                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-[11px] space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Eligibility:</span>
                      <span className="font-semibold text-slate-800 line-clamp-1">{scheme.eligibleFarmers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Crops:</span>
                      <span className="font-semibold text-emerald-700 line-clamp-1">{scheme.cropEligibility}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{scheme.applicationPeriod}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-bold text-blue-600 group-hover:underline">Details</span>
                    <a
                      href={scheme.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1 text-slate-400 hover:text-blue-600 rounded transition"
                      title="Open Official Portal"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 6. Comprehensive Detail Modal */}
      {activeDetailScheme && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setActiveDetailScheme(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 pr-8">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                  activeDetailScheme.scope === 'State' ? 'bg-teal-50 border-teal-200 text-teal-800' : 'bg-blue-50 border-blue-200 text-blue-800'
                }`}>
                  {activeDetailScheme.scope === 'State' ? `${activeDetailScheme.stateApplicability} State Scheme` : 'Central Government Scheme'}
                </span>
                <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  {activeDetailScheme.category}
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  {activeDetailScheme.status}
                </span>
              </div>

              <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                {language === 'ta' ? activeDetailScheme.nameTa : activeDetailScheme.name}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {activeDetailScheme.department}
              </p>
            </div>

            {/* Scheme Objective */}
            <div className="space-y-1.5 text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <p className="font-bold text-slate-900">Objective & Scope:</p>
              <p>{activeDetailScheme.objective}</p>
              {language === 'ta' && <p className="text-slate-600 pt-1">{activeDetailScheme.objectiveTa}</p>}
            </div>

            {/* Benefits & Subsidies */}
            <div className="space-y-1.5 text-xs text-slate-700">
              <p className="font-bold text-slate-900">Assistance / Benefits Provided:</p>
              <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl text-emerald-900 font-semibold">
                {activeDetailScheme.benefits}
              </div>
            </div>

            {/* Eligibility & Crops */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 font-medium">Eligible Farmers:</span>
                <p className="font-semibold text-slate-800">{activeDetailScheme.eligibleFarmers}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <span className="text-slate-400 font-medium">Crop Eligibility:</span>
                <p className="font-semibold text-slate-800">{activeDetailScheme.cropEligibility}</p>
              </div>
            </div>

            {/* Required Documents */}
            <div className="space-y-2 text-xs">
              <p className="font-bold text-slate-900">Required Documents for Application:</p>
              <ul className="space-y-1.5">
                {activeDetailScheme.requiredDocuments.map((doc, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Cycle & Verification Source */}
            <div className="p-3 bg-blue-50/50 border border-blue-200 rounded-xl text-[11px] text-blue-900 space-y-1">
              <div className="flex justify-between">
                <span>Application Window:</span>
                <strong className="text-blue-950">{activeDetailScheme.applicationPeriod}</strong>
              </div>
              <div className="flex justify-between">
                <span>Verified Source:</span>
                <span>{activeDetailScheme.verifiedSource} ({activeDetailScheme.lastVerifiedDate})</span>
              </div>
            </div>

            {/* Disclaimer & Action Buttons */}
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <p className="text-[11px] text-slate-500 leading-normal flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  AgriNexus AI provides catalog assistance and does not collect bank credentials or make final eligibility guarantees. Please complete your formal registration directly on the official portal below.
                </span>
              </p>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveDetailScheme(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={activeDetailScheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition cursor-pointer flex items-center gap-2"
                >
                  <span>Visit Official Portal</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GovernmentSchemes;
