import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private readonly supabaseClient: SupabaseClient | null;

  constructor() {
    const { supabaseUrl, supabaseKey } = environment.supabase;
    const hasUrl = supabaseUrl.trim().length > 0;
    const hasPublishableKey = supabaseKey.trim().length > 0;

    if (hasUrl !== hasPublishableKey) {
      throw new Error(
        'Configure both Supabase URL and publishable key in the Angular environment.',
      );
    }

    this.supabaseClient = hasUrl ? createClient(supabaseUrl, supabaseKey) : null;
  }

  get isConfigured(): boolean {
    return this.supabaseClient !== null;
  }

  get client(): SupabaseClient {
    if (!this.supabaseClient) {
      throw new Error(
        'Supabase is not configured. Set the URL and publishable key in the Angular environment.',
      );
    }

    return this.supabaseClient;
  }
}
