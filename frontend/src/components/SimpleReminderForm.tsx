import { useState, useEffect } from 'react';
import { Calendar, Clock, Tag, Repeat, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import type { UpdateReminderInput, Category } from '../types/reminder';

interface SimpleReminderFormProps {
    initialData?: UpdateReminderInput & { id?: string };
    categories?: Category[];
    onSubmit: (data: any) => void;
    onCancel?: () => void;
    onParseNaturalLanguage?: (text: string) => void;
    isLoading?: boolean;
    isEdit?: boolean;
}

export const SimpleReminderForm = ({
    initialData,
    categories = [],
    onSubmit,
    onCancel,
    onParseNaturalLanguage,
    isLoading = false,
    isEdit = false
}: SimpleReminderFormProps) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [scheduledFor, setScheduledFor] = useState(
        initialData?.scheduledFor ? new Date(initialData.scheduledFor).toISOString().slice(0, 16) : ''
    );
    const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(initialData?.priority || 'medium');
    const [categoryId, setCategoryId] = useState(initialData?.categoryId || '');
    const [tags, setTags] = useState<string[]>(initialData?.tags || []);
    const [recurrenceType, setRecurrenceType] = useState<'once' | 'daily' | 'weekly' | 'monthly' | 'yearly'>(
        initialData?.recurrence?.type || 'once'
    );
    const [recurrenceInterval, setRecurrenceInterval] = useState(initialData?.recurrence?.interval || 1);
    const [tagInput, setTagInput] = useState('');
    const [naturalLanguageInput, setNaturalLanguageInput] = useState('');

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title || '');
            setDescription(initialData.description || '');
            setScheduledFor(
                initialData.scheduledFor ? new Date(initialData.scheduledFor).toISOString().slice(0, 16) : ''
            );
            setPriority(initialData.priority || 'medium');
            setCategoryId(initialData.categoryId || '');
            setTags(initialData.tags || []);
            setRecurrenceType(initialData.recurrence?.type || 'once');
            setRecurrenceInterval(initialData.recurrence?.interval || 1);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const formData = {
            title,
            description: description || undefined,
            scheduledFor,
            priority,
            categoryId: categoryId || undefined,
            tags,
            recurrence:
                recurrenceType === 'once'
                    ? undefined
                    : {
                          type: recurrenceType,
                          interval: recurrenceInterval
                      }
        };

        onSubmit(formData);
    };

    const handleAddTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const handleNaturalLanguageParse = () => {
        if (naturalLanguageInput.trim() && onParseNaturalLanguage) {
            onParseNaturalLanguage(naturalLanguageInput);
        }
    };

    return (
        <Card className='w-full max-w-2xl mx-auto'>
            <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                    <Calendar className='w-5 h-5' />
                    {isEdit ? 'Edit Reminder' : 'Create New Reminder'}
                </CardTitle>
            </CardHeader>
            <CardContent className='space-y-6'>
                {!isEdit && onParseNaturalLanguage && (
                    <div className='space-y-2'>
                        <label className='text-sm font-medium'>Quick Create with Natural Language</label>
                        <div className='flex gap-2'>
                            <Input
                                placeholder="e.g., 'Remind me to call John tomorrow at 3pm'"
                                value={naturalLanguageInput}
                                onChange={e => setNaturalLanguageInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleNaturalLanguageParse()}
                            />
                            <Button
                                type='button'
                                variant='outline'
                                onClick={handleNaturalLanguageParse}
                                disabled={!naturalLanguageInput.trim()}
                            >
                                <Sparkles className='w-4 h-4 mr-2' />
                                Parse
                            </Button>
                        </div>
                        <Separator />
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className='space-y-6'
                >
                    <div>
                        <label className='text-sm font-medium mb-2 block'>Title *</label>
                        <Input
                            placeholder='Enter reminder title'
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className='text-sm font-medium mb-2 block'>Description</label>
                        <Textarea
                            placeholder='Add additional details (optional)'
                            className='min-h-[80px]'
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                        />
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <label className='text-sm font-medium mb-2 block flex items-center gap-2'>
                                <Clock className='w-4 h-4' />
                                Scheduled For *
                            </label>
                            <Input
                                type='datetime-local'
                                value={scheduledFor}
                                onChange={e => setScheduledFor(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label className='text-sm font-medium mb-2 block'>Priority</label>
                            <Select
                                value={priority}
                                onValueChange={value => setPriority(value as 'low' | 'medium' | 'high')}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder='Select priority' />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value='low'>Low</SelectItem>
                                    <SelectItem value='medium'>Medium</SelectItem>
                                    <SelectItem value='high'>High</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {categories.length > 0 && (
                        <div>
                            <label className='text-sm font-medium mb-2 block'>Category</label>
                            <Select
                                value={categoryId}
                                onValueChange={setCategoryId}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder='Select category (optional)' />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value=''>No Category</SelectItem>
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

                    <div className='space-y-3'>
                        <label className='text-sm font-medium flex items-center gap-2'>
                            <Tag className='w-4 h-4' />
                            Tags
                        </label>
                        <div className='flex gap-2'>
                            <Input
                                placeholder='Add tag'
                                value={tagInput}
                                onChange={e => setTagInput(e.target.value)}
                                onKeyDown={e => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddTag();
                                    }
                                }}
                            />
                            <Button
                                type='button'
                                variant='outline'
                                onClick={handleAddTag}
                            >
                                Add
                            </Button>
                        </div>
                        {tags.length > 0 && (
                            <div className='flex flex-wrap gap-2'>
                                {tags.map(tag => (
                                    <Badge
                                        key={tag}
                                        variant='secondary'
                                        className='cursor-pointer hover:bg-destructive hover:text-destructive-foreground'
                                        onClick={() => handleRemoveTag(tag)}
                                    >
                                        {tag} ×
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className='space-y-4'>
                        <label className='text-sm font-medium flex items-center gap-2'>
                            <Repeat className='w-4 h-4' />
                            Recurrence
                        </label>

                        <Select
                            value={recurrenceType}
                            onValueChange={value =>
                                setRecurrenceType(value as 'once' | 'daily' | 'weekly' | 'monthly' | 'yearly')
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value='once'>No Repeat</SelectItem>
                                <SelectItem value='daily'>Daily</SelectItem>
                                <SelectItem value='weekly'>Weekly</SelectItem>
                                <SelectItem value='monthly'>Monthly</SelectItem>
                                <SelectItem value='yearly'>Yearly</SelectItem>
                            </SelectContent>
                        </Select>

                        {recurrenceType && recurrenceType !== 'once' && (
                            <div className='space-y-4 p-4 bg-muted/50 rounded-lg'>
                                <div>
                                    <label className='text-sm font-medium mb-2 block'>
                                        Repeat every {recurrenceInterval}{' '}
                                        {recurrenceType === 'daily'
                                            ? 'day(s)'
                                            : recurrenceType === 'weekly'
                                              ? 'week(s)'
                                              : recurrenceType === 'monthly'
                                                ? 'month(s)'
                                                : 'year(s)'}
                                    </label>
                                    <Input
                                        type='number'
                                        min={1}
                                        value={recurrenceInterval}
                                        onChange={e => setRecurrenceInterval(parseInt(e.target.value) || 1)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className='flex gap-3 pt-4'>
                        <Button
                            type='submit'
                            disabled={isLoading || !title.trim() || !scheduledFor}
                            className='flex-1'
                        >
                            {isLoading ? 'Saving...' : isEdit ? 'Update Reminder' : 'Create Reminder'}
                        </Button>
                        {onCancel && (
                            <Button
                                type='button'
                                variant='outline'
                                onClick={onCancel}
                                className='flex-1'
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};
