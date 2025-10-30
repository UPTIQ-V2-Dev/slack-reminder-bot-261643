import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { SimpleReminderForm } from '../components/SimpleReminderForm';
import { createReminder, getCategories, parseNaturalLanguage } from '../services/reminders';
import type { NLPResult } from '../types/reminder';
import { Link } from 'react-router-dom';

export const CreateReminderPage = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    // Queries
    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: getCategories
    });

    // Mutations
    const createMutation = useMutation({
        mutationFn: createReminder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reminders'] });
            toast.success('Reminder created successfully');
            navigate('/reminders');
        },
        onError: error => {
            toast.error('Failed to create reminder: ' + (error as Error).message);
        }
    });

    const nlpMutation = useMutation({
        mutationFn: parseNaturalLanguage,
        onSuccess: (result: NLPResult) => {
            toast.success(`Parsed successfully! Confidence: ${Math.round(result.confidence * 100)}%`);
        },
        onError: error => {
            toast.error('Failed to parse natural language: ' + (error as Error).message);
        }
    });

    const handleSubmit = (data: any) => {
        const formattedData = {
            ...data,
            scheduledFor: new Date(data.scheduledFor).toISOString(),
            recurrence: data.recurrence?.type === 'once' ? undefined : data.recurrence
        };
        createMutation.mutate(formattedData);
    };

    const handleCancel = () => {
        navigate('/reminders');
    };

    const handleNaturalLanguageParse = (text: string) => {
        nlpMutation.mutate(text);
    };

    return (
        <div className='container mx-auto p-6 max-w-4xl'>
            {/* Header */}
            <div className='flex items-center gap-3 mb-8'>
                <Link to='/reminders'>
                    <Button
                        variant='outline'
                        size='sm'
                    >
                        <ArrowLeft className='w-4 h-4 mr-2' />
                        Back to Reminders
                    </Button>
                </Link>
            </div>

            {/* Main Content */}
            <div className='max-w-2xl mx-auto'>
                <SimpleReminderForm
                    categories={categories}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                    onParseNaturalLanguage={handleNaturalLanguageParse}
                    isLoading={createMutation.isPending || nlpMutation.isPending}
                />
            </div>
        </div>
    );
};
