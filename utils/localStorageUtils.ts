import { Table } from './types';
import { DEFAULT_AI_CONFIG, AiConfig } from './services/aiService';
import { DataSource } from './types';

// Define the structure of stored data
interface StoredData {
  tables: Table[];
  activeTableId: string;
  aiConfig: AiConfig;
  dataSources: DataSource[];
  licenseAccepted: boolean;
  lastUpdated: number;
}

// Key for localStorage
const STORAGE_KEY = 'baseforge_data';
const LICENSE_ACCEPTED_KEY = 'baseforge_license_accepted';

// Default values
const DEFAULT_DATA: StoredData = {
  tables: [],
  activeTableId: '',
  aiConfig: DEFAULT_AI_CONFIG,
  dataSources: [],
  licenseAccepted: false,
  lastUpdated: Date.now(),
};

/**
 * Save data to localStorage
 */
export const saveToLocalStorage = (data: Partial<StoredData>): void => {
  try {
    const existingData = getFromLocalStorage();
    const updatedData = { ...existingData, ...data, lastUpdated: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Failed to save data to localStorage:', error);
  }
};

/**
 * Load data from localStorage
 */
export const getFromLocalStorage = (): StoredData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as StoredData;
      // Merge with defaults to ensure all properties exist
      return { ...DEFAULT_DATA, ...parsed };
    }
    return DEFAULT_DATA;
  } catch (error) {
    console.error('Failed to load data from localStorage:', error);
    return DEFAULT_DATA;
  }
};

/**
 * Clear all stored data
 */
export const clearLocalStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
};

/**
 * Check if license has been accepted
 */
export const isLicenseAccepted = (): boolean => {
  try {
    const stored = localStorage.getItem(LICENSE_ACCEPTED_KEY);
    return stored === 'true';
  } catch (error) {
    console.error('Failed to check license acceptance:', error);
    return false;
  }
};

/**
 * Set license acceptance status
 */
export const setLicenseAccepted = (accepted: boolean): void => {
  try {
    localStorage.setItem(LICENSE_ACCEPTED_KEY, accepted.toString());
  } catch (error) {
    console.error('Failed to set license acceptance:', error);
  }
};

/**
 * Get license information
 */
export const getLicenseInfo = (): { type: string; year: number; holder: string } => {
  return {
    type: 'MIT License',
    year: new Date().getFullYear(),
    holder: 'me-yeatz',
  };
};