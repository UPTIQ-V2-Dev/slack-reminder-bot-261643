export type ReminderPriority = 'low' | 'medium' | 'high';
export type ReminderStatus = 'active' | 'completed' | 'snoozed' | 'cancelled';
export type RecurrenceType = 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface RecurrencePattern {
    type: RecurrenceType;
    interval: number; // e.g., every 2 days, every 3 weeks
    daysOfWeek?: number[]; // 0-6, Sunday = 0
    dayOfMonth?: number; // 1-31 for monthly
    endDate?: string;
    maxOccurrences?: number;
}

export interface Reminder {
    id: string;
    title: string;
    description?: string;
    scheduledFor: string; // ISO date string
    priority: ReminderPriority;
    status: ReminderStatus;
    categoryId?: string;
    userId: string;
    recurrence?: RecurrencePattern;
    tags: string[];
    createdAt: string;
    updatedAt: string;
    completedAt?: string;
    snoozeUntil?: string;
}

export interface CreateReminderInput {
    title: string;
    description?: string;
    scheduledFor: string;
    priority: ReminderPriority;
    categoryId?: string;
    recurrence?: RecurrencePattern;
    tags: string[];
}

export interface UpdateReminderInput {
    title?: string;
    description?: string;
    scheduledFor?: string;
    priority?: ReminderPriority;
    categoryId?: string;
    recurrence?: RecurrencePattern;
    tags?: string[];
    status?: ReminderStatus;
    snoozeUntil?: string;
}

export interface ReminderFilter {
    status?: ReminderStatus[];
    priority?: ReminderPriority[];
    categoryId?: string;
    dateFrom?: string;
    dateTo?: string;
    tags?: string[];
    search?: string;
}

export interface ReminderSummary {
    total: number;
    active: number;
    completed: number;
    overdue: number;
    dueToday: number;
    upcoming: number;
}

export interface ReminderHistory {
    id: string;
    reminderId: string;
    action: 'created' | 'updated' | 'completed' | 'snoozed' | 'cancelled';
    details?: string;
    timestamp: string;
}

export interface NLPResult {
    title: string;
    scheduledFor: string;
    priority?: ReminderPriority;
    tags: string[];
    confidence: number;
}

export interface Category {
    id: string;
    name: string;
    description?: string;
    color: string;
    userId: string;
    reminderCount: number;
    createdAt: string;
}

export interface CreateCategoryInput {
    name: string;
    description?: string;
    color: string;
}

export interface UpdateCategoryInput {
    name?: string;
    description?: string;
    color?: string;
}
