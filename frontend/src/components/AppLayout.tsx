import { Outlet } from 'react-router-dom';
import { SidebarInset, SidebarProvider, SidebarTrigger } from './ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { Separator } from './ui/separator';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from './ui/breadcrumb';
import { useLocation } from 'react-router-dom';

const getBreadcrumbs = (pathname: string) => {
    const segments = pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Dashboard', href: '/' }];

    if (segments.length === 0) return breadcrumbs;

    let currentPath = '';
    segments.forEach((segment, index) => {
        currentPath += `/${segment}`;

        let label = segment.charAt(0).toUpperCase() + segment.slice(1);

        // Handle special cases
        switch (segment) {
            case 'reminders':
                label = 'Reminders';
                break;
            case 'categories':
                label = 'Categories';
                break;
            case 'notifications':
                label = 'Notifications';
                break;
            case 'profile':
                label = 'Profile';
                break;
            case 'settings':
                label = 'Settings';
                break;
            case 'new':
                label = 'New';
                break;
            case 'edit':
                label = 'Edit';
                break;
            default:
                // If it looks like an ID (UUID-like), show as "Details"
                if (segment.match(/^[a-f0-9-]{8,}$/i)) {
                    label = 'Details';
                }
        }

        breadcrumbs.push({
            label,
            href: currentPath
        });
    });

    return breadcrumbs;
};

export const AppLayout = () => {
    const location = useLocation();
    const breadcrumbs = getBreadcrumbs(location.pathname);

    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className='flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12'>
                    <div className='flex items-center gap-2 px-4'>
                        <SidebarTrigger className='-ml-1' />
                        <Separator
                            orientation='vertical'
                            className='mr-2 h-4'
                        />
                        <Breadcrumb>
                            <BreadcrumbList>
                                {breadcrumbs.map((breadcrumb, index) => (
                                    <div
                                        key={breadcrumb.href}
                                        className='flex items-center'
                                    >
                                        {index > 0 && <BreadcrumbSeparator />}
                                        <BreadcrumbItem className='hidden md:block'>
                                            {index === breadcrumbs.length - 1 ? (
                                                <BreadcrumbPage>{breadcrumb.label}</BreadcrumbPage>
                                            ) : (
                                                <BreadcrumbLink href={breadcrumb.href}>
                                                    {breadcrumb.label}
                                                </BreadcrumbLink>
                                            )}
                                        </BreadcrumbItem>
                                    </div>
                                ))}
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
                <div className='flex flex-1 flex-col gap-4 p-4 pt-0'>
                    <Outlet />
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
};
