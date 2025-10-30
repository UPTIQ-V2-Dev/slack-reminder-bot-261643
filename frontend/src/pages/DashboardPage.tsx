import { useQuery } from '@tanstack/react-query';
import { Calendar, Clock, CheckCircle, AlertTriangle, TrendingUp, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { ReminderCard } from '../components/ReminderCard';
import { getReminderSummary, getReminders } from '../services/reminders';
import { formatRelativeTime, getDueDateStatus } from '../lib/dateUtils';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
    // Queries
    const { data: summary, isLoading: summaryLoading } = useQuery({
        queryKey: ['reminder-summary'],
        queryFn: getReminderSummary
    });

    const { data: upcomingReminders = [] } = useQuery({
        queryKey: ['reminders', { limit: 5 }],
        queryFn: () => getReminders({}),
        select: data =>
            data
                .filter(r => r.status === 'active')
                .sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime())
                .slice(0, 5)
    });

    const { data: overdueReminders = [] } = useQuery({
        queryKey: ['reminders', { overdue: true }],
        queryFn: () => getReminders({}),
        select: data => data.filter(r => r.status === 'active' && getDueDateStatus(r.scheduledFor) === 'overdue')
    });

    const { data: todayReminders = [] } = useQuery({
        queryKey: ['reminders', { today: true }],
        queryFn: () => getReminders({}),
        select: data => data.filter(r => r.status === 'active' && getDueDateStatus(r.scheduledFor) === 'today')
    });

    const summaryCards = [
        {
            title: 'Total Reminders',
            value: summary?.total ?? 0,
            icon: Calendar,
            description: 'All reminders',
            color: 'text-blue-600',
            bgColor: 'bg-blue-100'
        },
        {
            title: 'Active',
            value: summary?.active ?? 0,
            icon: Clock,
            description: 'Pending reminders',
            color: 'text-orange-600',
            bgColor: 'bg-orange-100'
        },
        {
            title: 'Completed',
            value: summary?.completed ?? 0,
            icon: CheckCircle,
            description: 'Completed this month',
            color: 'text-green-600',
            bgColor: 'bg-green-100'
        },
        {
            title: 'Overdue',
            value: summary?.overdue ?? 0,
            icon: AlertTriangle,
            description: 'Needs attention',
            color: 'text-red-600',
            bgColor: 'bg-red-100'
        }
    ];

    if (summaryLoading) {
        return (
            <div className='container mx-auto p-6 max-w-6xl'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
                    {[...Array(4)].map((_, i) => (
                        <Card
                            key={i}
                            className='animate-pulse'
                        >
                            <CardContent className='p-6'>
                                <div className='h-4 bg-muted rounded w-3/4 mb-2'></div>
                                <div className='h-8 bg-muted rounded w-1/2 mb-2'></div>
                                <div className='h-3 bg-muted rounded w-full'></div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className='container mx-auto p-6 max-w-6xl'>
            {/* Page Header */}
            <div className='flex items-center justify-between mb-8'>
                <div>
                    <h1 className='text-3xl font-bold mb-2'>Dashboard</h1>
                    <p className='text-muted-foreground'>Overview of your reminders and upcoming tasks</p>
                </div>
                <Link to='/reminders/new'>
                    <Button>
                        <Plus className='w-4 h-4 mr-2' />
                        New Reminder
                    </Button>
                </Link>
            </div>

            {/* Summary Cards */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
                {summaryCards.map(card => {
                    const Icon = card.icon;
                    return (
                        <Card
                            key={card.title}
                            className='hover:shadow-md transition-shadow'
                        >
                            <CardContent className='p-6'>
                                <div className='flex items-center justify-between'>
                                    <div>
                                        <p className='text-sm font-medium text-muted-foreground mb-2'>{card.title}</p>
                                        <p className='text-2xl font-bold'>{card.value.toLocaleString()}</p>
                                        <p className='text-xs text-muted-foreground mt-1'>{card.description}</p>
                                    </div>
                                    <div className={`p-3 rounded-full ${card.bgColor} dark:bg-opacity-20`}>
                                        <Icon className={`w-6 h-6 ${card.color}`} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Quick Stats & Trends */}
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8'>
                <Card className='lg:col-span-1'>
                    <CardHeader>
                        <CardTitle className='flex items-center gap-2 text-lg'>
                            <TrendingUp className='w-5 h-5' />
                            Quick Stats
                        </CardTitle>
                    </CardHeader>
                    <CardContent className='space-y-4'>
                        <div className='flex items-center justify-between'>
                            <span className='text-sm text-muted-foreground'>Due Today</span>
                            <Badge variant={todayReminders.length > 0 ? 'default' : 'secondary'}>
                                {todayReminders.length}
                            </Badge>
                        </div>
                        <div className='flex items-center justify-between'>
                            <span className='text-sm text-muted-foreground'>Due This Week</span>
                            <Badge variant='outline'>{summary?.upcoming ?? 0}</Badge>
                        </div>
                        <div className='flex items-center justify-between'>
                            <span className='text-sm text-muted-foreground'>Overdue</span>
                            <Badge variant={overdueReminders.length > 0 ? 'destructive' : 'secondary'}>
                                {overdueReminders.length}
                            </Badge>
                        </div>
                        <Separator />
                        <div className='flex items-center justify-between'>
                            <span className='text-sm font-medium'>Completion Rate</span>
                            <span className='text-sm font-bold text-green-600'>
                                {summary?.total ? Math.round((summary.completed / summary.total) * 100) : 0}%
                            </span>
                        </div>
                    </CardContent>
                </Card>

                {/* Priority Distribution */}
                <Card className='lg:col-span-2'>
                    <CardHeader>
                        <CardTitle className='flex items-center justify-between text-lg'>
                            <span>Recent Activity</span>
                            <Link to='/reminders'>
                                <Button
                                    variant='outline'
                                    size='sm'
                                >
                                    View All
                                </Button>
                            </Link>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className='space-y-4'>
                            {upcomingReminders.length === 0 ? (
                                <div className='text-center py-8'>
                                    <Calendar className='w-12 h-12 text-muted-foreground mx-auto mb-4' />
                                    <p className='text-muted-foreground'>No upcoming reminders</p>
                                    <Link to='/reminders/new'>
                                        <Button
                                            variant='outline'
                                            size='sm'
                                            className='mt-2'
                                        >
                                            Create your first reminder
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                upcomingReminders.map(reminder => (
                                    <div
                                        key={reminder.id}
                                        className='flex items-center justify-between p-3 bg-muted/50 rounded-lg'
                                    >
                                        <div className='flex-1 min-w-0'>
                                            <p className='font-medium truncate'>{reminder.title}</p>
                                            <p className='text-sm text-muted-foreground'>
                                                {formatRelativeTime(reminder.scheduledFor)}
                                            </p>
                                        </div>
                                        <div className='flex items-center gap-2'>
                                            <Badge
                                                variant='outline'
                                                className='capitalize'
                                            >
                                                {reminder.priority}
                                            </Badge>
                                            {getDueDateStatus(reminder.scheduledFor) === 'overdue' && (
                                                <Badge variant='destructive'>Overdue</Badge>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Overdue Reminders Alert */}
            {overdueReminders.length > 0 && (
                <Card className='border-red-200 dark:border-red-800 mb-8'>
                    <CardHeader className='pb-3'>
                        <CardTitle className='flex items-center gap-2 text-red-600 dark:text-red-400'>
                            <AlertTriangle className='w-5 h-5' />
                            Overdue Reminders ({overdueReminders.length})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className='space-y-3'>
                            {overdueReminders.slice(0, 3).map(reminder => (
                                <ReminderCard
                                    key={reminder.id}
                                    reminder={reminder}
                                    className='border-red-100 dark:border-red-900'
                                />
                            ))}
                            {overdueReminders.length > 3 && (
                                <div className='text-center pt-3'>
                                    <Link to='/reminders?status=active&overdue=true'>
                                        <Button
                                            variant='outline'
                                            size='sm'
                                        >
                                            View {overdueReminders.length - 3} more overdue reminders
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Today's Reminders */}
            {todayReminders.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className='flex items-center justify-between'>
                            <span className='flex items-center gap-2'>
                                <Calendar className='w-5 h-5' />
                                Due Today ({todayReminders.length})
                            </span>
                            <Link to='/reminders?status=active&today=true'>
                                <Button
                                    variant='outline'
                                    size='sm'
                                >
                                    View All
                                </Button>
                            </Link>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className='space-y-3'>
                            {todayReminders.map(reminder => (
                                <ReminderCard
                                    key={reminder.id}
                                    reminder={reminder}
                                />
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};
