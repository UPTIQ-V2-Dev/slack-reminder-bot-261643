import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import { AppLayout } from './components/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { RemindersPage } from './pages/RemindersPage';
import { CreateReminderPage } from './pages/CreateReminderPage';
import { ComingSoonPage } from './pages/ComingSoonPage';
import { Tags, Bell, User, Settings } from 'lucide-react';

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            retry: 1
        }
    }
});

export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute='class'
                defaultTheme='system'
                enableSystem
                disableTransitionOnChange
            >
                <BrowserRouter>
                    <div className='min-h-screen bg-background'>
                        <Routes>
                            <Route
                                path='/'
                                element={<AppLayout />}
                            >
                                <Route
                                    index
                                    element={<DashboardPage />}
                                />
                                <Route
                                    path='reminders'
                                    element={<RemindersPage />}
                                />
                                <Route
                                    path='reminders/new'
                                    element={<CreateReminderPage />}
                                />
                                <Route
                                    path='categories'
                                    element={
                                        <ComingSoonPage
                                            title='Categories'
                                            description='Organize your reminders with custom categories and color coding.'
                                            icon={<Tags className='w-16 h-16 text-muted-foreground' />}
                                        />
                                    }
                                />
                                <Route
                                    path='notifications'
                                    element={
                                        <ComingSoonPage
                                            title='Notifications'
                                            description='Manage your notification preferences and view your notification history.'
                                            icon={<Bell className='w-16 h-16 text-muted-foreground' />}
                                        />
                                    }
                                />
                                <Route
                                    path='profile'
                                    element={
                                        <ComingSoonPage
                                            title='Profile'
                                            description='Manage your profile information, avatar, and account preferences.'
                                            icon={<User className='w-16 h-16 text-muted-foreground' />}
                                        />
                                    }
                                />
                                <Route
                                    path='settings'
                                    element={
                                        <ComingSoonPage
                                            title='Settings'
                                            description='Configure your reminder defaults, notification settings, and app preferences.'
                                            icon={<Settings className='w-16 h-16 text-muted-foreground' />}
                                        />
                                    }
                                />
                            </Route>
                        </Routes>
                    </div>
                    <Toaster position='top-right' />
                </BrowserRouter>
            </ThemeProvider>
        </QueryClientProvider>
    );
};
