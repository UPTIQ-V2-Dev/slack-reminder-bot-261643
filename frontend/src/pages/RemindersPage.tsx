import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Settings } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from '../components/ui/alert-dialog';
import { ReminderList } from '../components/ReminderList';
import { SimpleReminderForm } from '../components/SimpleReminderForm';
import {
    getReminders,
    getCategories,
    createReminder,
    updateReminder,
    deleteReminder,
    parseNaturalLanguage,
    snoozeReminder
} from '../services/reminders';
import type { ReminderFilter, UpdateReminderInput, NLPResult } from '../types/reminder';

export const RemindersPage = () => {
    const [filter, setFilter] = useState<ReminderFilter>({});
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [editingReminderId, setEditingReminderId] = useState<string | null>(null);
    const [deletingReminderId, setDeletingReminderId] = useState<string | null>(null);
    const [snoozeDialogReminderId, setSnoozeDialogReminderId] = useState<string | null>(null);

    const queryClient = useQueryClient();

    // Queries
    const { data: reminders = [], isLoading: remindersLoading } = useQuery({
        queryKey: ['reminders', filter],
        queryFn: () => getReminders(filter)
    });

    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: getCategories
    });

    const editingReminder = editingReminderId ? reminders.find(r => r.id === editingReminderId) : null;

    // Mutations
    const createMutation = useMutation({
        mutationFn: createReminder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            setIsCreateDialogOpen(false);
            toast.success('Reminder created successfully');
        },
        onError: error => {
            toast.error('Failed to create reminder: ' + (error as Error).message);
        }
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateReminderInput }) => updateReminder(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            setEditingReminderId(null);
            toast.success('Reminder updated successfully');
        },
        onError: error => {
            toast.error('Failed to update reminder: ' + (error as Error).message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: deleteReminder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            setDeletingReminderId(null);
            toast.success('Reminder deleted successfully');
        },
        onError: error => {
            toast.error('Failed to delete reminder: ' + (error as Error).message);
        }
    });

    const completeMutation = useMutation({
        mutationFn: (id: string) => updateReminder(id, { status: 'completed' }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            toast.success('Reminder marked as completed');
        },
        onError: error => {
            toast.error('Failed to complete reminder: ' + (error as Error).message);
        }
    });

    const snoozeMutation = useMutation({
        mutationFn: ({ id, snoozeUntil }: { id: string; snoozeUntil: string }) => snoozeReminder(id, snoozeUntil),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            setSnoozeDialogReminderId(null);
            toast.success('Reminder snoozed');
        },
        onError: error => {
            toast.error('Failed to snooze reminder: ' + (error as Error).message);
        }
    });

    const nlpMutation = useMutation({
        mutationFn: parseNaturalLanguage,
        onSuccess: (result: NLPResult) => {
            // Pre-populate form with NLP results
            toast.success(`Parsed successfully! Confidence: ${Math.round(result.confidence * 100)}%`);
        },
        onError: error => {
            toast.error('Failed to parse natural language: ' + (error as Error).message);
        }
    });

    // Handlers
    const handleFilterChange = (newFilter: ReminderFilter) => {
        setFilter(newFilter);
    };

    const handleCreate = (data: any) => {
        const formattedData = {
            ...data,
            scheduledFor: new Date(data.scheduledFor).toISOString(),
            recurrence: data.recurrence?.type === 'once' ? undefined : data.recurrence
        };
        createMutation.mutate(formattedData);
    };

    const handleEdit = (id: string) => {
        setEditingReminderId(id);
    };

    const handleUpdate = (data: any) => {
        if (editingReminderId) {
            const formattedData = {
                ...data,
                scheduledFor: new Date(data.scheduledFor).toISOString(),
                recurrence: data.recurrence?.type === 'once' ? undefined : data.recurrence
            };
            updateMutation.mutate({ id: editingReminderId, data: formattedData as UpdateReminderInput });
        }
    };

    const handleDelete = (id: string) => {
        setDeletingReminderId(id);
    };

    const confirmDelete = () => {
        if (deletingReminderId) {
            deleteMutation.mutate(deletingReminderId);
        }
    };

    const handleComplete = (id: string) => {
        completeMutation.mutate(id);
    };

    const handleSnooze = (id: string) => {
        setSnoozeDialogReminderId(id);
    };

    const handleSnoozeConfirm = (hours: number) => {
        if (snoozeDialogReminderId) {
            const snoozeUntil = new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
            snoozeMutation.mutate({
                id: snoozeDialogReminderId,
                snoozeUntil
            });
        }
    };

    const handleNaturalLanguageParse = (text: string) => {
        nlpMutation.mutate(text);
    };

    const snoozeOptions = [
        { label: '15 minutes', hours: 0.25 },
        { label: '1 hour', hours: 1 },
        { label: '4 hours', hours: 4 },
        { label: 'Tomorrow', hours: 24 },
        { label: 'Next week', hours: 168 }
    ];

    return (
        <div className='container mx-auto p-6 max-w-6xl'>
            {/* Page Header */}
            <div className='flex items-center justify-between mb-8'>
                <div>
                    <h1 className='text-3xl font-bold mb-2'>Reminders</h1>
                    <p className='text-muted-foreground'>Manage your reminders and stay organized</p>
                </div>
                <div className='flex gap-2'>
                    <Button
                        variant='outline'
                        size='sm'
                    >
                        <Settings className='w-4 h-4 mr-2' />
                        Settings
                    </Button>
                    <Dialog
                        open={isCreateDialogOpen}
                        onOpenChange={setIsCreateDialogOpen}
                    >
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className='w-4 h-4 mr-2' />
                                New Reminder
                            </Button>
                        </DialogTrigger>
                        <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
                            <DialogHeader>
                                <DialogTitle>Create New Reminder</DialogTitle>
                            </DialogHeader>
                            <SimpleReminderForm
                                categories={categories}
                                onSubmit={handleCreate}
                                onCancel={() => setIsCreateDialogOpen(false)}
                                onParseNaturalLanguage={handleNaturalLanguageParse}
                                isLoading={createMutation.isPending || nlpMutation.isPending}
                            />
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            {/* Reminder List */}
            <ReminderList
                reminders={reminders}
                categories={categories}
                onCreateNew={() => setIsCreateDialogOpen(true)}
                onComplete={handleComplete}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onSnooze={handleSnooze}
                onFilterChange={handleFilterChange}
                isLoading={remindersLoading}
            />

            {/* Edit Dialog */}
            <Dialog
                open={!!editingReminderId}
                onOpenChange={() => setEditingReminderId(null)}
            >
                <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
                    <DialogHeader>
                        <DialogTitle>Edit Reminder</DialogTitle>
                    </DialogHeader>
                    {editingReminder && (
                        <SimpleReminderForm
                            initialData={editingReminder}
                            categories={categories}
                            onSubmit={handleUpdate}
                            onCancel={() => setEditingReminderId(null)}
                            isLoading={updateMutation.isPending}
                            isEdit
                        />
                    )}
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog
                open={!!deletingReminderId}
                onOpenChange={() => setDeletingReminderId(null)}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Reminder</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this reminder? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={confirmDelete}
                            className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Snooze Dialog */}
            <Dialog
                open={!!snoozeDialogReminderId}
                onOpenChange={() => setSnoozeDialogReminderId(null)}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Snooze Reminder</DialogTitle>
                    </DialogHeader>
                    <div className='space-y-3'>
                        <p className='text-sm text-muted-foreground'>Choose how long to snooze this reminder:</p>
                        <div className='grid gap-2'>
                            {snoozeOptions.map(option => (
                                <Button
                                    key={option.label}
                                    variant='outline'
                                    onClick={() => handleSnoozeConfirm(option.hours)}
                                    disabled={snoozeMutation.isPending}
                                    className='justify-start'
                                >
                                    {option.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};
