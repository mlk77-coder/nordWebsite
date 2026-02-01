// src/services/advertise_api.ts
//const API_BASE_URL = 'http://127.0.0.1:8000/api';
const API_BASE_URL = 'https://backend.nordsafe-ehs.com/api';

export interface Advertise {
  id: string;
  advertise_text: string;
  promo_code: string | null;
  status: 'active' | 'inactive';
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdvertiseResponse {
  data: Advertise[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface CreateAdvertiseData {
  advertise_text: string;
  promo_code?: string;
  status: 'active' | 'inactive';
  start_date?: string | null;
  end_date?: string | null;
}

class AdvertiseApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async getAdvertisements(params?: {
    status?: string;
    search?: string;
    per_page?: number;
    page?: number;
  }): Promise<AdvertiseResponse> {
    const queryParams = new URLSearchParams();
    
    if (params?.status) {
      queryParams.append('status', params.status);
    }
    
    if (params?.search) {
      queryParams.append('search', params.search);
    }
    
    if (params?.per_page) {
      queryParams.append('per_page', params.per_page.toString());
    }

    if (params?.page) {
      queryParams.append('page', params.page.toString());
    }

    const queryString = queryParams.toString();
    const endpoint = `/advertisements${queryString ? `?${queryString}` : ''}`;
    
    return this.request<AdvertiseResponse>(endpoint);
  }

  async getAdvertiseById(id: string): Promise<{ data: Advertise }> {
    return this.request<{ data: Advertise }>(`/advertisements/${id}`);
  }

  async createAdvertise(advertiseData: CreateAdvertiseData): Promise<{ data: Advertise }> {
    return this.request<{ data: Advertise }>('/advertisements', {
      method: 'POST',
      body: JSON.stringify(advertiseData),
    });
  }

  async updateAdvertise(id: string, advertiseData: Partial<CreateAdvertiseData>): Promise<{ data: Advertise }> {
    return this.request<{ data: Advertise }>(`/advertisements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(advertiseData),
    });
  }

  async deleteAdvertise(id: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/advertisements/${id}`, {
      method: 'DELETE',
    });
  }

  async getActiveAdvertisements(): Promise<AdvertiseResponse> {
    return this.request<AdvertiseResponse>('/advertisements/active');
  }

  // Get advertisements that are currently active (based on dates and status)
  async getCurrentlyActiveAdvertisements(): Promise<Advertise[]> {
    const response = await this.getAdvertisements({ status: 'active', per_page: 100 });
    const now = new Date();
    
    return response.data.filter(ad => {
      const startDate = ad.start_date ? new Date(ad.start_date) : null;
      const endDate = ad.end_date ? new Date(ad.end_date) : null;
      
      // Check if advertisement is currently active
      const isStarted = !startDate || startDate <= now;
      const isNotEnded = !endDate || endDate >= now;
      
      return isStarted && isNotEnded;
    });
  }
}

export const advertiseApiService = new AdvertiseApiService();