import { Link, usePage } from '@inertiajs/react';
import { BookOpen, FolderGit2, LayoutGrid } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';




import { Heart, Trophy } from 'lucide-react';


import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { index as cartIndex } from '@/routes/cart';
import { index as menuIndex } from '@/routes/menu';

import { dashboard as adminDashboard } from '@/routes/admin';
import { index as adminCategoriesIndex } from '@/routes/admin/categories';
import { index as adminMenuItemsIndex } from '@/routes/admin/menu-items';
import { index as adminOrdersIndex } from '@/routes/admin/orders';
import type { NavItem } from '@/types';

const customerNavItems: NavItem[] = [
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
    { title: 'Menu', href: menuIndex(), icon: LayoutGrid },
    { title: 'Cart', href: cartIndex(), icon: LayoutGrid },
    { title: 'Checkout', href: '/checkout', icon: LayoutGrid },
    { title: 'Order History', href: '/orders', icon: LayoutGrid },
    {
    title: 'Favorites',
    href: '/favorites',
    icon: Heart},

    {
    title: 'Most Favorite Foods',
    href: '/most-favorite-foods',
    icon: Trophy,
},

];


const adminNavItems: NavItem[] = [
    { title: 'Admin Dashboard', href: adminDashboard(), icon: LayoutGrid },
    { title: 'Categories', href: adminCategoriesIndex(), icon: LayoutGrid },
    { title: 'Menu Management', href: adminMenuItemsIndex(), icon: LayoutGrid },
    { title: 'Order Management', href: adminOrdersIndex(), icon: LayoutGrid },
    
    

    {
    title: 'Most Favorite Foods',
    href: '/most-favorite-foods',
    icon: Trophy,
},

];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const isAdmin = auth.user?.role === 'admin';
    const mainNavItems = isAdmin ? adminNavItems : customerNavItems;
    const homeRoute = isAdmin ? adminDashboard() : dashboard();

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={homeRoute} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
