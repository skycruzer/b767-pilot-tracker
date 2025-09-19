'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Users,
  Plane,
  ClipboardCheck,
  FileText,
  Settings,
  ChevronLeft,
  Menu,
  UserCheck,
  Calendar,
  AlertTriangle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { UserMenu } from '@/components/auth/user-menu'

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Pilots',
    href: '/pilots',
    icon: Users,
    subItems: [
      { title: 'All Pilots', href: '/pilots' },
      { title: 'Add New', href: '/pilots/new' },
    ],
  },
  {
    title: 'Fleet',
    href: '/fleet',
    icon: Plane,
  },
  {
    title: 'Checks & Expiries',
    href: '/checks',
    icon: ClipboardCheck,
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    subItems: [
      { title: 'Fleet Configuration', href: '/settings/fleet-config' },
      { title: 'Crew Requirements', href: '/settings/crew-requirements' },
      { title: 'Check Types', href: '/settings/check-types' },
      { title: 'Notifications', href: '/settings/notifications' },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = React.useState(false)
  const [expandedItems, setExpandedItems] = React.useState<string[]>([])

  const toggleExpanded = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href)
        ? prev.filter((item) => item !== href)
        : [...prev, href]
    )
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={cn(
          'hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:flex-col transition-all duration-300',
          collapsed ? 'lg:w-16' : 'lg:w-64'
        )}
      >
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-3 pb-4">
          <div className="flex h-16 shrink-0 items-center justify-between">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <Plane className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold">B767 Tracker</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className="ml-auto"
            >
              <ChevronLeft
                className={cn(
                  'h-4 w-4 transition-transform',
                  collapsed && 'rotate-180'
                )}
              />
            </Button>
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-1">
              {sidebarItems.map((item) => (
                <li key={item.href}>
                  <div>
                    <Link
                      href={item.href}
                      onClick={() => item.subItems && toggleExpanded(item.href)}
                      className={cn(
                        'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 hover:bg-gray-50',
                        pathname === item.href
                          ? 'bg-gray-50 text-blue-600'
                          : 'text-gray-700 hover:text-blue-600'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'h-6 w-6 shrink-0',
                          pathname === item.href
                            ? 'text-blue-600'
                            : 'text-gray-400 group-hover:text-blue-600'
                        )}
                        aria-hidden="true"
                      />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                    {!collapsed && item.subItems && expandedItems.includes(item.href) && (
                      <ul className="mt-1 ml-9 space-y-1">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              className={cn(
                                'group flex gap-x-3 rounded-md p-2 text-sm leading-6 hover:bg-gray-50',
                                pathname === subItem.href
                                  ? 'bg-gray-50 text-blue-600'
                                  : 'text-gray-700 hover:text-blue-600'
                              )}
                            >
                              {subItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </nav>
          {/* User Menu at bottom */}
          <div className="border-t border-gray-200 pt-4">
            <UserMenu />
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="fixed left-4 top-4 z-40"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <div className="flex h-full flex-col gap-y-5 overflow-y-auto bg-white px-3 pb-4">
              <div className="flex h-16 shrink-0 items-center gap-2 px-3">
                <Plane className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold">B767 Tracker</span>
              </div>
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-1">
                  {sidebarItems.map((item) => (
                    <li key={item.href}>
                      <div>
                        <Link
                          href={item.href}
                          onClick={() => item.subItems && toggleExpanded(item.href)}
                          className={cn(
                            'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 hover:bg-gray-50',
                            pathname === item.href
                              ? 'bg-gray-50 text-blue-600'
                              : 'text-gray-700 hover:text-blue-600'
                          )}
                        >
                          <item.icon
                            className={cn(
                              'h-6 w-6 shrink-0',
                              pathname === item.href
                                ? 'text-blue-600'
                                : 'text-gray-400 group-hover:text-blue-600'
                            )}
                            aria-hidden="true"
                          />
                          <span>{item.title}</span>
                        </Link>
                        {item.subItems && expandedItems.includes(item.href) && (
                          <ul className="mt-1 ml-9 space-y-1">
                            {item.subItems.map((subItem) => (
                              <li key={subItem.href}>
                                <Link
                                  href={subItem.href}
                                  className={cn(
                                    'group flex gap-x-3 rounded-md p-2 text-sm leading-6 hover:bg-gray-50',
                                    pathname === subItem.href
                                      ? 'bg-gray-50 text-blue-600'
                                      : 'text-gray-700 hover:text-blue-600'
                                  )}
                                >
                                  {subItem.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </nav>
              {/* User Menu at bottom for mobile */}
              <div className="border-t border-gray-200 pt-4">
                <UserMenu />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}