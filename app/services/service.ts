// app/services/service.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface FetchOptions extends RequestInit {
    headers?: Record<string, string>;
}

export const ApiService = {
    async request<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

        const headers = {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        };

        const config: RequestInit = {
            ...options,
            headers,
        };

        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw data;
        }

        return data as T;
    },

    get<T>(endpoint: string, options?: FetchOptions) {
        return this.request<T>(endpoint, { ...options, method: 'GET' });
    },

    post<T>(endpoint: string, body: any, options?: FetchOptions) {
        return this.request<T>(endpoint, { ...options, method: 'POST', body: JSON.stringify(body) });
    },

    put<T>(endpoint: string, body: any, options?: FetchOptions) {
        return this.request<T>(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) });
    },

    delete<T>(endpoint: string, options?: FetchOptions) {
        return this.request<T>(endpoint, { ...options, method: 'DELETE' });
    }
};
