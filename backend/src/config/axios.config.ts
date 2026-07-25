import axios from 'axios';
import { 
  HUGGINGFACE_API_KEY, 
  HUGGINGFACE_BASE_URL, 
  QWEN_BASE_URL, 
  QWEN_API_KEY, 
  GOOGLE_TRANSLATE_API_KEY 
} from './env.config';

export const huggingFaceAxios = axios.create({
  baseURL: HUGGINGFACE_BASE_URL,
  timeout: 120000,
  headers: {
    Authorization: `Bearer ${HUGGINGFACE_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

export const qwenAxios = axios.create({
  baseURL: QWEN_BASE_URL,
  timeout: 60000,
  headers: {
    Authorization: `Bearer ${QWEN_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

export const googleTranslateAxios = axios.create({
  baseURL: 'https://translation.googleapis.com/language/translate/v2',
  timeout: 30000,
  params: {
    key: GOOGLE_TRANSLATE_API_KEY,
  },
});

[huggingFaceAxios, qwenAxios, googleTranslateAxios].forEach((instance) => {
  instance.interceptors.request.use((config) => {
    (config as any).metadata = { startTime: Date.now() };
    return config;
  });

  instance.interceptors.response.use(
    (response) => {
      const duration = Date.now() - (response.config as any).metadata.startTime;
      console.log(`[${response.config.method?.toUpperCase()}] ${response.config.url} - ${duration}ms`);
      return response;
    },
    (error) => {
      if (error.config) {
        const duration = Date.now() - (error.config as any).metadata.startTime;
        console.error(`[${error.config.method?.toUpperCase()}] ${error.config.url} - FAILED in ${duration}ms: ${error.message}`);
      }
      return Promise.reject(error);
    }
  );
});
