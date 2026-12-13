// ─── User & Auth ────────────────────────────────────────────────────────────

export type Role = 'FARMER' | 'BUYER' | 'SELLER' | 'ADMIN';

export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  phone?: string;
  role: Role;
  active: boolean;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  fullName: string;
  phone?: string;
  password: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// ─── Farmer Profile & Farm ───────────────────────────────────────────────────

export interface FarmerProfile {
  id: number;
  userId: number;
  fullName: string;
  phone: string;
  village: string;
  district: string;
  state: string;
  totalLandArea: number;
  landUnit: 'ACRES' | 'HECTARES';
  createdAt: string;
}

export interface Farm {
  id: number;
  farmerId: number;
  name: string;
  district: string;
  village: string;
  area: number;
  landUnit: 'ACRES' | 'HECTARES';
  soilType: 'ALLUVIAL' | 'BLACK' | 'RED' | 'LATERITE' | 'SANDY' | 'CLAY';
  waterSource: string;
  irrigationType: string;
  status: 'ACTIVE' | 'INACTIVE' | 'FALLOW';
  createdAt: string;
}

// ─── Crop ────────────────────────────────────────────────────────────────────

export interface CropCatalog {
  id: number;
  name: string;
  localName?: string;
  category: string;
  season: string;
  minTemperature: number;
  maxTemperature: number;
  minRainfall: number;
  maxRainfall: number;
  optimalPh: number;
  growingDays: number;
  description?: string;
}

export interface CropRecommendation {
  id: number;
  farmId: number;
  requestedAt: string;
  soilN: number;
  soilP: number;
  soilK: number;
  soilPh: number;
  season: string;
  rainfall?: number;
  topRecommendation: string;
  confidence: number;
  alternatives: RecommendationAlternative[];
  featureImportance?: Record<string, number>;
  notes?: string;
}

export interface RecommendationAlternative {
  cropName: string;
  confidence: number;
  suitabilityReason: string;
}

// ─── Soil ────────────────────────────────────────────────────────────────────

export interface SoilTestReport {
  id: number;
  farmId: number;
  labName: string;
  reportNumber: string;
  reportDate: string;
  uploadedAt: string;
  fileUrl?: string;
  status: 'PENDING' | 'PROCESSED' | 'FAILED';
}

export interface SoilMeasurement {
  id: number;
  reportId?: number;
  farmId: number;
  measuredAt: string;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicMatter?: number;
  electricalConductivity?: number;
  source: 'LAB_REPORT' | 'MANUAL_ENTRY';
}

// ─── Simulation ───────────────────────────────────────────────────────────────

export interface SimulationScenario {
  label: string;
  yieldMultiplier: number;
  priceMultiplier: number;
  totalCost: number;
  totalRevenue: number;
  netProfit: number;
}

export interface FarmSimulation {
  id?: number;
  farmId: number;
  cropId: number;
  cropName: string;
  farmName: string;
  area: number;
  seedCost: number;
  fertilizerCost: number;
  labourCost: number;
  irrigationCost: number;
  otherCost: number;
  expectedYield: number;
  sellingPrice: number;
  totalCost: number;
  totalRevenue: number;
  netProfit: number;
  breakEvenPrice: number;
  breakEvenYield: number;
  scenarios: SimulationScenario[];
  savedAt?: string;
  assumptions?: string[];
}

// ─── Market ──────────────────────────────────────────────────────────────────

export interface MandiMarket {
  id: number;
  name: string;
  district: string;
  state: string;
  latitude?: number;
  longitude?: number;
}

export interface MarketPrice {
  id: number;
  marketId: number;
  marketName: string;
  cropId: number;
  cropName: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  date: string;
  unit: string;
}

export interface PriceTrend {
  date: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
}

export interface TransportEstimate {
  fromMarket: string;
  toMarket: string;
  distanceKm: number;
  estimatedCostPerQuintal: number;
}

// ─── Harvest ─────────────────────────────────────────────────────────────────

export interface HarvestBatch {
  id: number;
  farmId: number;
  farmName: string;
  cropId: number;
  cropName: string;
  batchCode: string;
  plannedHarvestDate: string;
  actualHarvestDate?: string;
  estimatedQuantityKg: number;
  actualQuantityKg?: number;
  gradeQuality: 'A' | 'B' | 'C' | 'UNGRADED';
  status: 'PLANNED' | 'HARVESTED' | 'SOLD' | 'PARTIAL';
  askingPricePerKg?: number;
  createdAt: string;
}

export interface SurplusAnalysis {
  batchId: number;
  totalQuantityKg: number;
  allocatedQuantityKg: number;
  unallocatedQuantityKg: number;
  unallocatedPercentage: number;
  recommendations: string[];
}

// ─── Buyer ───────────────────────────────────────────────────────────────────

export interface BuyerProfile {
  id: number;
  userId: number;
  businessName: string;
  businessType: string;
  district: string;
  state: string;
  annualPurchaseVolume?: number;
  certifications?: string[];
  preferredCrops?: string[];
  contactEmail: string;
  contactPhone: string;
}

export interface BuyerOffer {
  id: number;
  batchId: number;
  buyerId: number;
  buyerName: string;
  buyerDistrict: string;
  offeredPricePerKg: number;
  requestedQuantityKg: number;
  distanceKm?: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  createdAt: string;
  message?: string;
}

// ─── Allocation ───────────────────────────────────────────────────────────────

export interface Allocation {
  buyerId: number;
  buyerName: string;
  allocatedQuantityKg: number;
  pricePerKg: number;
  totalRevenue: number;
  distanceKm?: number;
}

export interface AllocationResult {
  batchId: number;
  totalQuantityKg: number;
  allocations: Allocation[];
  totalRevenue: number;
  unallocatedQuantityKg: number;
  optimizationScore: number;
}

// ─── Notification ─────────────────────────────────────────────────────────────

export type NotificationType = 'ALERT' | 'INFO' | 'SUCCESS' | 'WARNING';

export interface Notification {
  id: number;
  userId: number;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  linkUrl?: string;
}

// ─── API Wrappers ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// ─── Chat Assistant ───────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  role: 'USER' | 'ASSISTANT';
  content: string;
  timestamp: string;
  language?: 'en' | 'ta';
}

export interface ChatSession {
  sessionId: string;
  messages: ChatMessage[];
  createdAt: string;
}
