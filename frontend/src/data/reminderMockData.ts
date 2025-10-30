import { Reminder, ReminderSummary, Category, ReminderHistory, NLPResult } from '../types/reminder';

export const mockReminders: Reminder[] = [
    {
        id: '1',
        title: 'Team standup meeting',
        description: 'Daily standup with the development team',
        scheduledFor: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
        priority: 'high',
        status: 'active',
        categoryId: '1',
        userId: 'user1',
        recurrence: {
            type: 'daily',
            interval: 1,
            daysOfWeek: [1, 2, 3, 4, 5] // weekdays
        },
        tags: ['work', 'meeting'],
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '2',
        title: 'Buy groceries',
        description: 'Pick up milk, bread, and eggs from the store',
        scheduledFor: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
        priority: 'medium',
        status: 'active',
        categoryId: '2',
        userId: 'user1',
        tags: ['personal', 'shopping'],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '3',
        title: 'Submit quarterly report',
        description: 'Complete and submit Q4 performance report',
        scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // tomorrow
        priority: 'high',
        status: 'active',
        categoryId: '1',
        userId: 'user1',
        tags: ['work', 'deadline'],
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '4',
        title: 'Doctor appointment',
        description: 'Annual checkup with Dr. Smith',
        scheduledFor: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
        priority: 'medium',
        status: 'active',
        categoryId: '3',
        userId: 'user1',
        tags: ['health', 'appointment'],
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '5',
        title: 'Call mom',
        scheduledFor: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago (overdue)
        priority: 'low',
        status: 'active',
        categoryId: '2',
        userId: 'user1',
        tags: ['family', 'personal'],
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '6',
        title: 'Gym workout',
        description: 'Leg day workout',
        scheduledFor: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // yesterday
        priority: 'medium',
        status: 'completed',
        categoryId: '3',
        userId: 'user1',
        tags: ['fitness', 'health'],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    }
];

export const mockReminderSummary: ReminderSummary = {
    total: 6,
    active: 5,
    completed: 1,
    overdue: 1,
    dueToday: 2,
    upcoming: 2
};

export const mockCategories: Category[] = [
    {
        id: '1',
        name: 'Work',
        description: 'Work-related reminders and tasks',
        color: '#3B82F6',
        userId: 'user1',
        reminderCount: 2,
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '2',
        name: 'Personal',
        description: 'Personal tasks and reminders',
        color: '#10B981',
        userId: 'user1',
        reminderCount: 2,
        createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '3',
        name: 'Health',
        description: 'Health and wellness reminders',
        color: '#F59E0B',
        userId: 'user1',
        reminderCount: 2,
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    }
];

export const mockReminderHistory: ReminderHistory[] = [
    {
        id: 'h1',
        reminderId: '1',
        action: 'created',
        details: 'Reminder created with daily recurrence',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: 'h2',
        reminderId: '6',
        action: 'completed',
        details: 'Workout completed successfully',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: 'h3',
        reminderId: '2',
        action: 'updated',
        details: 'Added description and tags',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    }
];

export const mockNLPResult: NLPResult = {
    title: 'Team meeting tomorrow at 3pm',
    scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000 + 15 * 60 * 60 * 1000).toISOString(),
    priority: 'high',
    tags: ['work', 'meeting'],
    confidence: 0.95
};
