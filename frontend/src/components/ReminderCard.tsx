import { Clock, Tag, AlertCircle, CheckCircle, Calendar, MoreHorizontal } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { formatRelativeTime, getDueDateStatus, formatRecurrenceText } from '../lib/dateUtils';
import type { Reminder } from '../types/reminder';
import { cn } from '../lib/utils';

interface ReminderCardProps {
    reminder: Reminder;
    onComplete?: (id: string) => void;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
    onSnooze?: (id: string) => void;
    className?: string;
}

export const ReminderCard = ({ reminder, onComplete, onEdit, onDelete, onSnooze, className }: ReminderCardProps) => {
    const dueDateStatus = getDueDateStatus(reminder.scheduledFor);

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high':
                return 'text-red-600 dark:text-red-400';
            case 'medium':
                return 'text-yellow-600 dark:text-yellow-400';
            case 'low':
                return 'text-green-600 dark:text-green-400';
            default:
                return 'text-gray-600 dark:text-gray-400';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
            case 'snoozed':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
            case 'cancelled':
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
        }
    };

    const getDueDateColor = (status: string) => {
        switch (status) {
            case 'overdue':
                return 'text-red-600 dark:text-red-400';
            case 'today':
                return 'text-orange-600 dark:text-orange-400';
            case 'tomorrow':
                return 'text-blue-600 dark:text-blue-400';
            default:
                return 'text-gray-600 dark:text-gray-400';
        }
    };

    return (
        <Card
            className={cn(
                'transition-all hover:shadow-md',
                reminder.status === 'completed' && 'opacity-60',
                dueDateStatus === 'overdue' && reminder.status === 'active' && 'border-red-200 dark:border-red-800',
                className
            )}
        >
            <CardContent className='p-4'>
                <div className='flex items-start justify-between gap-3'>
                    <div className='flex-1 min-w-0'>
                        <div className='flex items-center gap-2 mb-2'>
                            <h3
                                className={cn(
                                    'font-medium truncate',
                                    reminder.status === 'completed' && 'line-through text-muted-foreground'
                                )}
                            >
                                {reminder.title}
                            </h3>
                            <Badge
                                variant='secondary'
                                className={cn('text-xs capitalize', getPriorityColor(reminder.priority))}
                            >
                                {reminder.priority}
                            </Badge>
                        </div>

                        {reminder.description && (
                            <p className='text-sm text-muted-foreground mb-2 line-clamp-2'>{reminder.description}</p>
                        )}

                        <div className='flex items-center gap-4 text-xs text-muted-foreground'>
                            <div className={cn('flex items-center gap-1', getDueDateColor(dueDateStatus))}>
                                <Clock className='w-3 h-3' />
                                {formatRelativeTime(reminder.scheduledFor)}
                                {dueDateStatus === 'overdue' && <AlertCircle className='w-3 h-3 text-red-500' />}
                            </div>

                            {reminder.recurrence && (
                                <div className='flex items-center gap-1'>
                                    <Calendar className='w-3 h-3' />
                                    {formatRecurrenceText(reminder.recurrence)}
                                </div>
                            )}
                        </div>

                        {reminder.tags.length > 0 && (
                            <div className='flex items-center gap-1 mt-2'>
                                <Tag className='w-3 h-3 text-muted-foreground' />
                                <div className='flex flex-wrap gap-1'>
                                    {reminder.tags.slice(0, 3).map(tag => (
                                        <Badge
                                            key={tag}
                                            variant='outline'
                                            className='text-xs py-0'
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                    {reminder.tags.length > 3 && (
                                        <Badge
                                            variant='outline'
                                            className='text-xs py-0'
                                        >
                                            +{reminder.tags.length - 3}
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className='flex items-center gap-2'>
                        <Badge className={getStatusColor(reminder.status)}>{reminder.status}</Badge>

                        {reminder.status === 'active' && onComplete && (
                            <Button
                                size='sm'
                                variant='outline'
                                onClick={() => onComplete(reminder.id)}
                                className='h-8 px-2'
                            >
                                <CheckCircle className='w-3 h-3' />
                            </Button>
                        )}

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant='ghost'
                                    size='sm'
                                    className='h-8 w-8 p-0'
                                >
                                    <MoreHorizontal className='w-4 h-4' />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align='end'>
                                {onEdit && (
                                    <DropdownMenuItem onClick={() => onEdit(reminder.id)}>Edit</DropdownMenuItem>
                                )}
                                {onSnooze && reminder.status === 'active' && (
                                    <DropdownMenuItem onClick={() => onSnooze(reminder.id)}>Snooze</DropdownMenuItem>
                                )}
                                {onComplete && reminder.status === 'active' && (
                                    <DropdownMenuItem onClick={() => onComplete(reminder.id)}>
                                        Mark Complete
                                    </DropdownMenuItem>
                                )}
                                {onDelete && (
                                    <DropdownMenuItem
                                        onClick={() => onDelete(reminder.id)}
                                        className='text-red-600 dark:text-red-400'
                                    >
                                        Delete
                                    </DropdownMenuItem>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
