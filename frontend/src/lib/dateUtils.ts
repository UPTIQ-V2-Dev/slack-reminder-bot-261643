import { format, formatDistanceToNow, isToday, isTomorrow, isYesterday, isPast, parseISO } from 'date-fns';

export const formatDateTime = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'MMM dd, yyyy HH:mm');
};

export const formatDate = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'MMM dd, yyyy');
};

export const formatTime = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'HH:mm');
};

export const formatRelativeTime = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;

    if (isToday(dateObj)) {
        return `Today at ${formatTime(dateObj)}`;
    }

    if (isTomorrow(dateObj)) {
        return `Tomorrow at ${formatTime(dateObj)}`;
    }

    if (isYesterday(dateObj)) {
        return `Yesterday at ${formatTime(dateObj)}`;
    }

    return formatDateTime(dateObj);
};

export const formatDistanceToNowShort = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true });
};

export const isOverdue = (date: string | Date): boolean => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isPast(dateObj) && !isToday(dateObj);
};

export const getDueDateStatus = (date: string | Date): 'overdue' | 'today' | 'tomorrow' | 'upcoming' => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;

    if (isOverdue(dateObj)) return 'overdue';
    if (isToday(dateObj)) return 'today';
    if (isTomorrow(dateObj)) return 'tomorrow';
    return 'upcoming';
};

export const formatRecurrenceText = (recurrence: any): string => {
    if (!recurrence) return 'No recurrence';

    const { type, interval, daysOfWeek } = recurrence;

    switch (type) {
        case 'daily':
            return interval === 1 ? 'Daily' : `Every ${interval} days`;
        case 'weekly':
            if (daysOfWeek?.length) {
                const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                const selectedDays = daysOfWeek.map((day: number) => dayNames[day]).join(', ');
                return `Weekly on ${selectedDays}`;
            }
            return interval === 1 ? 'Weekly' : `Every ${interval} weeks`;
        case 'monthly':
            return interval === 1 ? 'Monthly' : `Every ${interval} months`;
        case 'yearly':
            return interval === 1 ? 'Yearly' : `Every ${interval} years`;
        default:
            return 'Custom recurrence';
    }
};
