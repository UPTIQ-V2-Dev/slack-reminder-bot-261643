import { apiClient } from '../lib/api';
import type {
    Reminder,
    CreateReminderInput,
    UpdateReminderInput,
    ReminderFilter,
    ReminderSummary,
    ReminderHistory,
    NLPResult,
    Category,
    CreateCategoryInput,
    UpdateCategoryInput
} from '../types/reminder';
import {
    mockReminders,
    mockReminderSummary,
    mockCategories,
    mockReminderHistory,
    mockNLPResult
} from '../data/reminderMockData';

// Reminder Services
export const getReminders = async (filter?: ReminderFilter): Promise<Reminder[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        let filteredReminders = [...mockReminders];

        if (filter?.status?.length) {
            filteredReminders = filteredReminders.filter(r => filter.status!.includes(r.status));
        }

        if (filter?.priority?.length) {
            filteredReminders = filteredReminders.filter(r => filter.priority!.includes(r.priority));
        }

        if (filter?.categoryId) {
            filteredReminders = filteredReminders.filter(r => r.categoryId === filter.categoryId);
        }

        if (filter?.search) {
            const search = filter.search.toLowerCase();
            filteredReminders = filteredReminders.filter(
                r =>
                    r.title.toLowerCase().includes(search) ||
                    r.description?.toLowerCase().includes(search) ||
                    r.tags.some(tag => tag.toLowerCase().includes(search))
            );
        }

        if (filter?.tags?.length) {
            filteredReminders = filteredReminders.filter(r => filter.tags!.some(tag => r.tags.includes(tag)));
        }

        if (filter?.dateFrom) {
            filteredReminders = filteredReminders.filter(r => new Date(r.scheduledFor) >= new Date(filter.dateFrom!));
        }

        if (filter?.dateTo) {
            filteredReminders = filteredReminders.filter(r => new Date(r.scheduledFor) <= new Date(filter.dateTo!));
        }

        return filteredReminders.sort(
            (a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime()
        );
    }

    const params = new URLSearchParams();
    if (filter?.status?.length) params.append('status', filter.status.join(','));
    if (filter?.priority?.length) params.append('priority', filter.priority.join(','));
    if (filter?.categoryId) params.append('categoryId', filter.categoryId);
    if (filter?.search) params.append('search', filter.search);
    if (filter?.tags?.length) params.append('tags', filter.tags.join(','));
    if (filter?.dateFrom) params.append('dateFrom', filter.dateFrom);
    if (filter?.dateTo) params.append('dateTo', filter.dateTo);

    const response = await apiClient.get(`/reminders?${params.toString()}`);
    return response.data;
};

export const getReminder = async (id: string): Promise<Reminder> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const reminder = mockReminders.find(r => r.id === id);
        if (!reminder) {
            throw new Error('Reminder not found');
        }
        return reminder;
    }

    const response = await apiClient.get(`/reminders/${id}`);
    return response.data;
};

export const createReminder = async (input: CreateReminderInput): Promise<Reminder> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const newReminder: Reminder = {
            id: Math.random().toString(36).substr(2, 9),
            ...input,
            status: 'active',
            userId: 'user1',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        mockReminders.push(newReminder);
        return newReminder;
    }

    const response = await apiClient.post('/reminders', input);
    return response.data;
};

export const updateReminder = async (id: string, input: UpdateReminderInput): Promise<Reminder> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const index = mockReminders.findIndex(r => r.id === id);
        if (index === -1) {
            throw new Error('Reminder not found');
        }

        const updatedReminder = {
            ...mockReminders[index],
            ...input,
            updatedAt: new Date().toISOString(),
            ...(input.status === 'completed' ? { completedAt: new Date().toISOString() } : {})
        };

        mockReminders[index] = updatedReminder;
        return updatedReminder;
    }

    const response = await apiClient.put(`/reminders/${id}`, input);
    return response.data;
};

export const deleteReminder = async (id: string): Promise<void> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const index = mockReminders.findIndex(r => r.id === id);
        if (index === -1) {
            throw new Error('Reminder not found');
        }
        mockReminders.splice(index, 1);
        return;
    }

    await apiClient.delete(`/reminders/${id}`);
};

export const getReminderSummary = async (): Promise<ReminderSummary> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return mockReminderSummary;
    }

    const response = await apiClient.get('/reminders/summary');
    return response.data;
};

export const getReminderHistory = async (id: string): Promise<ReminderHistory[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return mockReminderHistory.filter(h => h.reminderId === id);
    }

    const response = await apiClient.get(`/reminders/${id}/history`);
    return response.data;
};

export const parseNaturalLanguage = async (text: string): Promise<NLPResult> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simple mock NLP processing
        const result: NLPResult = {
            ...mockNLPResult,
            title: text
        };

        // Basic date parsing
        if (text.toLowerCase().includes('tomorrow')) {
            result.scheduledFor = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
        } else if (text.toLowerCase().includes('today')) {
            result.scheduledFor = new Date().toISOString();
        } else if (text.toLowerCase().includes('next week')) {
            result.scheduledFor = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
        }

        // Basic priority detection
        if (text.toLowerCase().includes('urgent') || text.toLowerCase().includes('important')) {
            result.priority = 'high';
        } else if (text.toLowerCase().includes('low priority')) {
            result.priority = 'low';
        }

        return result;
    }

    const response = await apiClient.post('/reminders/parse-natural-language', { text });
    return response.data;
};

export const snoozeReminder = async (id: string, snoozeUntil: string): Promise<Reminder> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return updateReminder(id, {
            status: 'snoozed',
            snoozeUntil
        });
    }

    const response = await apiClient.post(`/reminders/${id}/snooze`, { snoozeUntil });
    return response.data;
};

// Category Services
export const getCategories = async (): Promise<Category[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return mockCategories;
    }

    const response = await apiClient.get('/categories');
    return response.data;
};

export const getCategory = async (id: string): Promise<Category> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const category = mockCategories.find(c => c.id === id);
        if (!category) {
            throw new Error('Category not found');
        }
        return category;
    }

    const response = await apiClient.get(`/categories/${id}`);
    return response.data;
};

export const createCategory = async (input: CreateCategoryInput): Promise<Category> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const newCategory: Category = {
            id: Math.random().toString(36).substr(2, 9),
            ...input,
            userId: 'user1',
            reminderCount: 0,
            createdAt: new Date().toISOString()
        };
        mockCategories.push(newCategory);
        return newCategory;
    }

    const response = await apiClient.post('/categories', input);
    return response.data;
};

export const updateCategory = async (id: string, input: UpdateCategoryInput): Promise<Category> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const index = mockCategories.findIndex(c => c.id === id);
        if (index === -1) {
            throw new Error('Category not found');
        }

        const updatedCategory = {
            ...mockCategories[index],
            ...input
        };

        mockCategories[index] = updatedCategory;
        return updatedCategory;
    }

    const response = await apiClient.put(`/categories/${id}`, input);
    return response.data;
};

export const deleteCategory = async (id: string): Promise<void> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const index = mockCategories.findIndex(c => c.id === id);
        if (index === -1) {
            throw new Error('Category not found');
        }
        mockCategories.splice(index, 1);
        return;
    }

    await apiClient.delete(`/categories/${id}`);
};
