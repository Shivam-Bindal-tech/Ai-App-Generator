import { create } from 'zustand';
import { AppConfig } from '../types/schema';
import { AppConfigSchema } from '../validators/schema';
import { TEMPLATES } from '../config/templates';
import { z } from 'zod';

export interface FormSubmission {
  id: string;
  timestamp: string;
  data: Record<string, any>;
}

interface AppState {
  rawJson: string;
  parsedConfig: AppConfig | null;
  validationErrors: { path: string; message: string }[];
  formSubmissions: Record<string, FormSubmission[]>;
  isLoading: boolean;
  activeTemplate: string;
  
  setRawJson: (json: string) => void;
  loadTemplate: (templateKey: string) => void;
  submitForm: (formId: string, data: Record<string, any>) => void;
  clearSubmissions: (formId?: string) => void;
  setIsLoading: (loading: boolean) => void;
}

// Module-scoped variable to track active template loading timeouts and prevent race conditions
let loadTemplateTimeout: ReturnType<typeof setTimeout> | null = null;

export const useAppStore = create<AppState>((set, get) => {
  // Helper function to parse and validate JSON with Zod
  const parseAndValidate = (jsonStr: string) => {
    if (!jsonStr.trim()) {
      return {
        parsedConfig: null,
        validationErrors: [{ path: 'JSON', message: 'Configuration is empty' }],
      };
    }

    try {
      const parsed = JSON.parse(jsonStr);
      const validationResult = AppConfigSchema.safeParse(parsed);

      if (!validationResult.success) {
        // Map Zod errors into standard validation error format
        const errors = validationResult.error.issues.map((err) => {
          const path = err.path.map((p) => (typeof p === 'number' ? `[${p}]` : p)).join('.');
          return {
            path: path || 'root',
            message: err.message,
          };
        });
        return { parsedConfig: null, validationErrors: errors };
      }

      return { parsedConfig: validationResult.data as AppConfig, validationErrors: [] };
    } catch (e: any) {
      return {
        parsedConfig: null,
        validationErrors: [{ path: 'SyntaxError', message: e.message || 'Malformed JSON' }],
      };
    }
  };

  // Initial state setup with the default SaaS Dashboard template
  const initialTemplateKey = 'dashboard';
  const initialJson = TEMPLATES[initialTemplateKey].config;
  const initialParse = parseAndValidate(initialJson);

  return {
    rawJson: initialJson,
    parsedConfig: initialParse.parsedConfig,
    validationErrors: initialParse.validationErrors,
    formSubmissions: {},
    isLoading: false,
    activeTemplate: initialTemplateKey,

    setRawJson: (json: string) => {
      set({ rawJson: json });
      const { parsedConfig, validationErrors } = parseAndValidate(json);
      set({ parsedConfig, validationErrors });
    },

    loadTemplate: (templateKey: string) => {
      if (!TEMPLATES[templateKey]) return;

      // Clear any pending template loading actions to prevent race conditions on rapid clicking
      if (loadTemplateTimeout) {
        clearTimeout(loadTemplateTimeout);
      }
      
      set({ isLoading: true, activeTemplate: templateKey });
      const json = TEMPLATES[templateKey].config;
      const { parsedConfig, validationErrors } = parseAndValidate(json);
      
      // Artificial short delay to demonstrate skeleton loads visually
      loadTemplateTimeout = setTimeout(() => {
        set({
          rawJson: json,
          parsedConfig,
          validationErrors,
          isLoading: false,
        });
        loadTemplateTimeout = null;
      }, 350);
    },

    submitForm: (formId: string, data: Record<string, any>) => {
      const submission: FormSubmission = {
        id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toLocaleTimeString(),
        data,
      };

      set((state) => {
        const currentSubmissions = state.formSubmissions[formId] || [];
        return {
          formSubmissions: {
            ...state.formSubmissions,
            [formId]: [submission, ...currentSubmissions],
          },
        };
      });
    },

    clearSubmissions: (formId?: string) => {
      set((state) => {
        if (formId) {
          const updated = { ...state.formSubmissions };
          delete updated[formId];
          return { formSubmissions: updated };
        }
        return { formSubmissions: {} };
      });
    },

    setIsLoading: (loading: boolean) => set({ isLoading: loading }),
  };
});
