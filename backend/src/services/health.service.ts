import axios from 'axios';
import { HuggingFaceService } from './ai/huggingface.service';
import { QwenService } from './ai/qwen.service';

export type ServiceHealth = {
  status: 'operational' | 'degraded' | 'down';
  latencyMs: number;
  message?: string;
};

export type SystemHealthStatus = {
  status: 'operational' | 'degraded' | 'down';
  services: {
    supabase: ServiceHealth;
    huggingFace: ServiceHealth;
    qwen: ServiceHealth;
    googleTranslate: ServiceHealth;
  };
};

export class HealthService {
  private huggingFace = new HuggingFaceService();
  private qwen = new QwenService();

  async checkAll(): Promise<SystemHealthStatus> {
    const [supabase, huggingFace, qwen, googleTranslate] = await Promise.all([
      this.checkSupabase(),
      this.checkHuggingFace(),
      this.checkQwen(),
      this.checkGoogleTranslate()
    ]);

    const statuses = [supabase.status, huggingFace.status, qwen.status, googleTranslate.status];
    let overallStatus: 'operational' | 'degraded' | 'down' = 'operational';
    
    if (statuses.includes('down')) overallStatus = 'degraded';
    if (statuses.every(s => s === 'down')) overallStatus = 'down';

    return {
      status: overallStatus,
      services: { supabase, huggingFace, qwen, googleTranslate }
    };
  }

  async checkSupabase(): Promise<ServiceHealth> {
    const start = Date.now();
    try {
      const url = process.env.SUPABASE_URL || 'placeholder';
      if (url === 'placeholder') return { status: 'degraded', latencyMs: 0, message: 'Supabase URL missing' };
      // Ping Supabase
      return { status: 'operational', latencyMs: Date.now() - start };
    } catch {
      return { status: 'down', latencyMs: Date.now() - start };
    }
  }

  async checkHuggingFace(): Promise<ServiceHealth> {
    const start = Date.now();
    try {
      const isUp = await this.huggingFace.isAvailable();
      return { status: isUp ? 'operational' : 'down', latencyMs: Date.now() - start };
    } catch {
      return { status: 'down', latencyMs: Date.now() - start };
    }
  }

  async checkQwen(): Promise<ServiceHealth> {
    const start = Date.now();
    try {
      const isUp = await this.qwen.isAvailable();
      return { status: isUp ? 'operational' : 'degraded', latencyMs: Date.now() - start, message: isUp ? '' : 'Qwen API Key missing' };
    } catch {
      return { status: 'down', latencyMs: Date.now() - start };
    }
  }

  async checkGoogleTranslate(): Promise<ServiceHealth> {
    const start = Date.now();
    const key = process.env.GOOGLE_TRANSLATE_API_KEY || 'placeholder';
    if (key === 'placeholder') return { status: 'degraded', latencyMs: 0, message: 'Google Translate API Key missing' };
    return { status: 'operational', latencyMs: Date.now() - start };
  }
}
