import { Calendar, Clock, Home, Settings, Bell, Tags, User, Plus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail
} from './ui/sidebar';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

const navigationItems = [
    {
        title: 'Dashboard',
        url: '/',
        icon: Home
    },
    {
        title: 'All Reminders',
        url: '/reminders',
        icon: Calendar
    },
    {
        title: 'Categories',
        url: '/categories',
        icon: Tags,
        badge: 'Soon'
    },
    {
        title: 'Notifications',
        url: '/notifications',
        icon: Bell,
        badge: 'Soon'
    }
];

const quickActions = [
    {
        title: 'New Reminder',
        url: '/reminders/new',
        icon: Plus
    }
];

const userItems = [
    {
        title: 'Profile',
        url: '/profile',
        icon: User,
        badge: 'Soon'
    },
    {
        title: 'Settings',
        url: '/settings',
        icon: Settings,
        badge: 'Soon'
    }
];

export const AppSidebar = () => {
    const location = useLocation();

    const isActive = (path: string) => {
        if (path === '/' && location.pathname === '/') return true;
        if (path !== '/' && location.pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <Sidebar collapsible='icon'>
            <SidebarHeader className='border-b border-sidebar-border'>
                <div className='flex items-center gap-2 px-2 py-2'>
                    <div className='flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground'>
                        <Clock className='w-4 h-4' />
                    </div>
                    <div className='flex flex-col'>
                        <span className='text-sm font-semibold'>Reminder Agent</span>
                        <span className='text-xs text-muted-foreground'>Stay organized</span>
                    </div>
                </div>
            </SidebarHeader>

            <SidebarContent>
                {/* Main Navigation */}
                <SidebarGroup>
                    <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navigationItems.map(item => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={isActive(item.url)}
                                        className='w-full'
                                    >
                                        <Link
                                            to={item.url}
                                            className='flex items-center gap-3'
                                        >
                                            <item.icon className='w-4 h-4' />
                                            <span>{item.title}</span>
                                            {item.badge && (
                                                <Badge
                                                    variant='secondary'
                                                    className='ml-auto text-xs'
                                                >
                                                    {item.badge}
                                                </Badge>
                                            )}
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* Quick Actions */}
                <SidebarGroup>
                    <SidebarGroupLabel>Quick Actions</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {quickActions.map(item => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link
                                            to={item.url}
                                            className='flex items-center gap-3'
                                        >
                                            <item.icon className='w-4 h-4' />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* User Settings */}
                <SidebarGroup>
                    <SidebarGroupLabel>Account</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {userItems.map(item => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link
                                            to={item.url}
                                            className='flex items-center gap-3'
                                        >
                                            <item.icon className='w-4 h-4' />
                                            <span>{item.title}</span>
                                            {item.badge && (
                                                <Badge
                                                    variant='outline'
                                                    className='ml-auto text-xs'
                                                >
                                                    {item.badge}
                                                </Badge>
                                            )}
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className='border-t border-sidebar-border'>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <div className='flex items-center gap-3 p-2'>
                                <Avatar className='w-8 h-8'>
                                    <AvatarFallback className='bg-primary text-primary-foreground text-sm'>
                                        JD
                                    </AvatarFallback>
                                </Avatar>
                                <div className='flex flex-col'>
                                    <span className='text-sm font-medium'>John Doe</span>
                                    <span className='text-xs text-muted-foreground'>john@example.com</span>
                                </div>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    );
};
