import { expect, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom'

/**
 * Cleanup after each test
 */
afterEach(() => {
  cleanup()
})

/**
 * Mock window.matchMedia
 */
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

/**
 * Mock window.scrollTo
 */
window.scrollTo = vi.fn()

/**
 * Mock IntersectionObserver
 */
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return []
  }
  unobserve() {}
}

/**
 * Mock localStorage
 */
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
global.localStorage = localStorageMock

/**
 * Mock Supabase client
 */
vi.mock('../services/supabase', () => ({
  supabase: {
    auth: {
      signUp: vi.fn(),
      signIn: vi.fn(),
      signOut: vi.fn(),
      getUser: vi.fn(),
    },
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
      update: vi.fn().mockReturnThis(),
      delete: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
    })),
  },
}))

/**
 * Suppress console errors in tests (optional)
 */
const originalError = console.error
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Warning: ReactDOM.render') ||
        args[0].includes('Not implemented: HTMLFormElement.prototype.submit'))
    ) {
      return
    }
    originalError.call(console, ...args)
  }
})

afterAll(() => {
  console.error = originalError
})

/**
 * Global test utilities
 */
export const mockDelay = (ms = 0) =>
  new Promise((resolve) => setTimeout(resolve, ms))

export const createMockUser = (overrides = {}) => ({
  id: 'test-user-id',
  email: 'test@example.com',
  full_name: 'Test User',
  role: 'tenant',
  is_verified: false,
  ...overrides,
})

export const createMockProperty = (overrides = {}) => ({
  id: 'test-property-id',
  owner_id: 'test-user-id',
  title: 'Test Property',
  description: 'A test property description',
  price: 5000,
  bedrooms: 2,
  bathrooms: 1,
  furnished: true,
  type: 'flat',
  address: 'Test Address, Mbabane',
  latitude: -26.5225,
  longitude: 31.4659,
  photos: [],
  is_featured: false,
  is_active: true,
  created_at: new Date().toISOString(),
  ...overrides,
})

export const createMockPayment = (overrides = {}) => ({
  id: 'test-payment-id',
  payer_id: 'test-user-id',
  receiver_id: 'landlord-id',
  amount: 5000,
  commission: 100,
  transaction_type: 'rent',
  momo_transaction_id: 'momo-123',
  status: 'completed',
  created_at: new Date().toISOString(),
  ...overrides,
})

/**
 * Make utilities globally available in tests
 */
global.mockDelay = mockDelay
global.createMockUser = createMockUser
global.createMockProperty = createMockProperty
global.createMockPayment = createMockPayment
