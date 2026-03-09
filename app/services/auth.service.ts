// app/services/auth.service.ts

import { ApiService } from './service';

export const AuthService = {
    async register(userData: any) {
        return ApiService.post('/accounts/register/', userData);
    },

    async login(credentials: any) {
        const data: any = await ApiService.post('/accounts/login/', credentials);

        // Store the token in LocalStorage
        if (data && data.token) {
            if (typeof window !== "undefined") {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
            }
        }

        return data;
    },

    logout() {
        if (typeof window !== "undefined") {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        }
    },

    getCurrentUser() {
        if (typeof window !== "undefined") {
            const userStr = localStorage.getItem("user");
            if (userStr) return JSON.parse(userStr);
        }
        return null;
    },

    getToken() {
        if (typeof window !== "undefined") {
            return localStorage.getItem("token");
        }
        return null;
    }
};
