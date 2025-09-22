// Product Status Enum
export enum ProductStatus {
  IN_STOCK = 'IN_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
  UNKNOWN = 'UNKNOWN'
}

// User Types
export interface User {
  id: string
  email: string
  createdAt: string
  updatedAt: string
}

export interface CreateUserRequest {
  email: string
}

export interface UpdateUserRequest {
  email?: string
}

// Product Types
export interface Product {
  id: string
  url: string
  name?: string
  userId: string
  isActive: boolean
  notifyEnabled: boolean
  createdAt: string
  updatedAt: string
  currentState?: ProductState
}

export interface CreateProductRequest {
  url: string
  name?: string
  notifyEnabled?: boolean
}

export interface UpdateProductRequest {
  url?: string
  name?: string
  isActive?: boolean
  notifyEnabled?: boolean
}

// Product State Types
export interface ProductState {
  id: string
  productId: string
  state: ProductStatus
  confidence: number
  checkedAt: string
  metadata?: Record<string, any>
}

// Alert Types
export interface Alert {
  id: string
  productId: string
  userId: string
  oldState: ProductStatus
  newState: ProductStatus
  sentAt: string
  emailSent: boolean
  product?: Product
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Crawling Types
export interface CrawlResult {
  status: ProductStatus
  confidence: number
  metadata: {
    structuredData?: any
    buttonStates?: any
    textSignals?: string[]
    priceInfo?: any
    timestamp: string
  }
}

export interface CrawlConfig {
  delayMs: number
  maxConcurrent: number
  userAgent: string
  timeout: number
}

// Email Types
export interface EmailTemplate {
  subject: string
  html: string
  text: string
}

export interface EmailConfig {
  host: string
  port: number
  secure: boolean
  auth: {
    user: string
    pass: string
  }
}

// Settings Types
export interface UserSettings {
  email: string
  notificationsEnabled: boolean
  crawlFrequency: 'hourly' | 'daily' | 'weekly'
}

export interface UpdateSettingsRequest {
  email?: string
  notificationsEnabled?: boolean
  crawlFrequency?: 'hourly' | 'daily' | 'weekly'
}

// Error Types
export interface ApiError {
  code: string
  message: string
  details?: any
}

// Validation Types
export interface ValidationError {
  field: string
  message: string
  value?: any
}