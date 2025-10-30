import { Clock, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

interface ComingSoonPageProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
}

export const ComingSoonPage = ({ title, description, icon }: ComingSoonPageProps) => {
    return (
        <div className='container mx-auto p-6 max-w-2xl'>
            <div className='flex items-center gap-3 mb-8'>
                <Link to='/'>
                    <Button
                        variant='outline'
                        size='sm'
                    >
                        <ArrowLeft className='w-4 h-4 mr-2' />
                        Back to Dashboard
                    </Button>
                </Link>
            </div>

            <Card className='text-center'>
                <CardContent className='p-12'>
                    <div className='flex justify-center mb-6'>
                        {icon || <Clock className='w-16 h-16 text-muted-foreground' />}
                    </div>

                    <h1 className='text-3xl font-bold mb-4'>{title}</h1>
                    <p className='text-lg text-muted-foreground mb-8'>{description}</p>

                    <div className='space-y-4'>
                        <div className='flex justify-center'>
                            <div className='inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium'>
                                Coming Soon
                            </div>
                        </div>

                        <p className='text-sm text-muted-foreground'>
                            This feature is currently under development and will be available in a future update.
                        </p>

                        <div className='pt-4'>
                            <Link to='/'>
                                <Button>Explore Current Features</Button>
                            </Link>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
