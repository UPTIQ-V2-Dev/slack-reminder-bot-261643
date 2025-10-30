import { useState } from 'react';
import { Search, Filter, Plus, Calendar, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { ReminderCard } from './ReminderCard';
import type { Reminder, ReminderFilter, Category } from '../types/reminder';

interface ReminderListProps {
    reminders: Reminder[];
    categories?: Category[];
    onCreateNew?: () => void;
    onComplete?: (id: string) => void;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
    onSnooze?: (id: string) => void;
    onFilterChange?: (filter: ReminderFilter) => void;
    isLoading?: boolean;
    className?: string;
}

export const ReminderList = ({
    reminders,
    categories = [],
    onCreateNew,
    onComplete,
    onEdit,
    onDelete,
    onSnooze,
    onFilterChange,
    isLoading = false,
    className
}: ReminderListProps) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState<string>('all');
    const [selectedPriority, setSelectedPriority] = useState<string>('all');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [showFilters, setShowFilters] = useState(false);

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        applyFilters({ search: value });
    };

    const handleStatusChange = (value: string) => {
        setSelectedStatus(value);
        applyFilters({
            status: value === 'all' ? undefined : [value as any]
        });
    };

    const handlePriorityChange = (value: string) => {
        setSelectedPriority(value);
        applyFilters({
            priority: value === 'all' ? undefined : [value as any]
        });
    };

    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        applyFilters({
            categoryId: value === 'all' ? undefined : value
        });
    };

    const applyFilters = (newFilter: Partial<ReminderFilter>) => {
        const filter: ReminderFilter = {
            search: searchTerm,
            status: selectedStatus === 'all' ? undefined : [selectedStatus as any],
            priority: selectedPriority === 'all' ? undefined : [selectedPriority as any],
            categoryId: selectedCategory === 'all' ? undefined : selectedCategory,
            ...newFilter
        };

        onFilterChange?.(filter);
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedStatus('all');
        setSelectedPriority('all');
        setSelectedCategory('all');
        onFilterChange?.({});
    };

    const hasActiveFilters =
        searchTerm || selectedStatus !== 'all' || selectedPriority !== 'all' || selectedCategory !== 'all';

    const groupedReminders = reminders.reduce(
        (groups, reminder) => {
            const now = new Date();
            const reminderDate = new Date(reminder.scheduledFor);
            const isOverdue = reminderDate < now && reminder.status === 'active';
            const isToday = reminderDate.toDateString() === now.toDateString();

            let group = 'upcoming';
            if (reminder.status === 'completed') group = 'completed';
            else if (reminder.status === 'snoozed') group = 'snoozed';
            else if (isOverdue) group = 'overdue';
            else if (isToday) group = 'today';

            if (!groups[group]) groups[group] = [];
            groups[group].push(reminder);
            return groups;
        },
        {} as Record<string, Reminder[]>
    );

    const getGroupIcon = (group: string) => {
        switch (group) {
            case 'overdue':
                return <AlertCircle className='w-4 h-4 text-red-500' />;
            case 'today':
                return <Calendar className='w-4 h-4 text-orange-500' />;
            case 'upcoming':
                return <Calendar className='w-4 h-4 text-blue-500' />;
            default:
                return <Calendar className='w-4 h-4 text-gray-500' />;
        }
    };

    const getGroupTitle = (group: string) => {
        switch (group) {
            case 'overdue':
                return 'Overdue';
            case 'today':
                return 'Due Today';
            case 'upcoming':
                return 'Upcoming';
            case 'completed':
                return 'Completed';
            case 'snoozed':
                return 'Snoozed';
            default:
                return group;
        }
    };

    if (isLoading) {
        return (
            <div className='space-y-4'>
                {[...Array(3)].map((_, i) => (
                    <Card
                        key={i}
                        className='animate-pulse'
                    >
                        <CardContent className='p-4'>
                            <div className='h-4 bg-muted rounded w-3/4 mb-2'></div>
                            <div className='h-3 bg-muted rounded w-1/2 mb-3'></div>
                            <div className='flex gap-2'>
                                <div className='h-6 bg-muted rounded w-16'></div>
                                <div className='h-6 bg-muted rounded w-20'></div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }

    return (
        <div className={`space-y-6 ${className}`}>
            {/* Header with Search and Actions */}
            <div className='flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between'>
                <div className='flex-1 max-w-md'>
                    <div className='relative'>
                        <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4' />
                        <Input
                            placeholder='Search reminders...'
                            value={searchTerm}
                            onChange={e => handleSearchChange(e.target.value)}
                            className='pl-10'
                        />
                    </div>
                </div>

                <div className='flex gap-2'>
                    <Button
                        variant='outline'
                        size='sm'
                        onClick={() => setShowFilters(!showFilters)}
                        className='flex items-center gap-2'
                    >
                        <Filter className='w-4 h-4' />
                        Filters
                        {hasActiveFilters && (
                            <Badge
                                variant='secondary'
                                className='ml-1 text-xs'
                            >
                                Active
                            </Badge>
                        )}
                    </Button>

                    {onCreateNew && (
                        <Button
                            onClick={onCreateNew}
                            className='flex items-center gap-2'
                        >
                            <Plus className='w-4 h-4' />
                            New Reminder
                        </Button>
                    )}
                </div>
            </div>

            {/* Filters */}
            {showFilters && (
                <Card>
                    <CardContent className='p-4'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                            <div>
                                <label className='text-sm font-medium mb-2 block'>Status</label>
                                <Select
                                    value={selectedStatus}
                                    onValueChange={handleStatusChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value='all'>All Status</SelectItem>
                                        <SelectItem value='active'>Active</SelectItem>
                                        <SelectItem value='completed'>Completed</SelectItem>
                                        <SelectItem value='snoozed'>Snoozed</SelectItem>
                                        <SelectItem value='cancelled'>Cancelled</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className='text-sm font-medium mb-2 block'>Priority</label>
                                <Select
                                    value={selectedPriority}
                                    onValueChange={handlePriorityChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value='all'>All Priorities</SelectItem>
                                        <SelectItem value='high'>High</SelectItem>
                                        <SelectItem value='medium'>Medium</SelectItem>
                                        <SelectItem value='low'>Low</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {categories.length > 0 && (
                                <div>
                                    <label className='text-sm font-medium mb-2 block'>Category</label>
                                    <Select
                                        value={selectedCategory}
                                        onValueChange={handleCategoryChange}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value='all'>All Categories</SelectItem>
                                            {categories.map(category => (
                                                <SelectItem
                                                    key={category.id}
                                                    value={category.id}
                                                >
                                                    <div className='flex items-center gap-2'>
                                                        <div
                                                            className='w-3 h-3 rounded-full'
                                                            style={{ backgroundColor: category.color }}
                                                        />
                                                        {category.name}
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            <div className='flex items-end'>
                                <Button
                                    variant='outline'
                                    size='sm'
                                    onClick={clearFilters}
                                    disabled={!hasActiveFilters}
                                    className='w-full'
                                >
                                    Clear Filters
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Results Summary */}
            <div className='flex items-center gap-4 text-sm text-muted-foreground'>
                <span>
                    {reminders.length} reminder{reminders.length !== 1 ? 's' : ''}
                </span>
                {hasActiveFilters && (
                    <Badge
                        variant='outline'
                        className='text-xs'
                    >
                        Filtered
                    </Badge>
                )}
            </div>

            {/* Grouped Reminders */}
            {reminders.length === 0 ? (
                <Card>
                    <CardContent className='p-8 text-center'>
                        <Calendar className='w-12 h-12 text-muted-foreground mx-auto mb-4' />
                        <h3 className='text-lg font-medium mb-2'>No reminders found</h3>
                        <p className='text-muted-foreground mb-4'>
                            {hasActiveFilters
                                ? 'Try adjusting your filters or search terms'
                                : 'Get started by creating your first reminder'}
                        </p>
                        {onCreateNew && !hasActiveFilters && (
                            <Button onClick={onCreateNew}>
                                <Plus className='w-4 h-4 mr-2' />
                                Create Reminder
                            </Button>
                        )}
                    </CardContent>
                </Card>
            ) : (
                <div className='space-y-6'>
                    {Object.entries(groupedReminders).map(([group, groupReminders]) => (
                        <div
                            key={group}
                            className='space-y-3'
                        >
                            <div className='flex items-center gap-2'>
                                {getGroupIcon(group)}
                                <h3 className='font-medium text-lg'>
                                    {getGroupTitle(group)} ({groupReminders.length})
                                </h3>
                            </div>
                            <Separator />
                            <div className='grid gap-3'>
                                {groupReminders.map(reminder => (
                                    <ReminderCard
                                        key={reminder.id}
                                        reminder={reminder}
                                        onComplete={onComplete}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                        onSnooze={onSnooze}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
