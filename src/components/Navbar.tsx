// Import libraries
import { Bell, Building2, CalendarClock, CalendarDays, CheckCheck, CreditCard, FileText, LifeBuoy, LogOut, Menu, Moon, PawPrint, Settings, Stethoscope, Sun, Syringe, User, UserPlus, Users } from "lucide-react";
import { Button, buttonVariants } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useTheme } from "./theme-provider";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useState } from "react";

// Links
const links = [
    { label: "Patients", icon: PawPrint, active: true },
    { label: "Appointments", icon: CalendarDays, active: false },
    { label: "Owners", icon: Users, active: false },
];

const notifications = [
  { id: 1, icon: CalendarClock, title: "Upcoming appointment", text: "Luna · today at 10:30 AM", time: "5m", color: "bg-purple-500/15 text-purple-600 dark:text-purple-300" },
  { id: 2, icon: Syringe, title: "Vaccine due", text: "Rocky needs a booster this week", time: "1h", color: "bg-amber-500/15 text-amber-600 dark:text-amber-300" },
  { id: 3, icon: FileText, title: "Lab results ready", text: "Michi's blood test is available", time: "3h", color: "bg-sky-500/15 text-sky-600 dark:text-sky-300" },
  { id: 4, icon: UserPlus, title: "New patient", text: "Copito was registered", time: "1d", color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" },
];

// Define component
export default function Navbar() {
    const iconButton = buttonVariants({ variant: "ghost", size: "icon", className: "cursor-pointer" })
    const { theme, toggleTheme } = useTheme();
    const [unread, setUnread] = useState(true)

    return (
        <header className="sticky top-0 z-40 border-b bg-card dark:bg-card transform-gpu">
            <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4">
                {/* Logo */}
                <div className="flex items-center gap-2 font-bold text-2xl">
                    <img src="/logo-vetia.png" alt="logo" className="size-7 dark:invert" />
                    Vetia
                </div>

                {/* Nav */}
                <nav className="ml-6 hidden p-1 md:flex items-center gap-2">
                    {links.map(({ label, icon: Icon, active}) => (
                        <Button
                            key={label}
                            variant="ghost"
                            className={active ? "bg-accent text-accent-foreground cursor-pointer": "text-muted-foreground cursor-pointer"}
                        >
                            <Icon/>
                            {label}
                        </Button>
                    ))}
                </nav>

                {/* User actions */}
                <div className="ml-auto flex items-center gap-1">
                    

                    {/* Change theme */}
                    <Button
                        variant="ghost"
                        onClick={toggleTheme}
                        aria-label="Change theme"
                        className="cursor-pointer"
                    >
                        {theme === "dark" ? <Sun/> : <Moon/>}
                    </Button>

                    {/* View notifications */}
                    <DropdownMenu>
                        <DropdownMenuTrigger className={`${iconButton} relative`} aria-label="Notifications">
                            <Bell />
                            {unread && (
                            <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-card">
                                {notifications.length}
                            </span>
                            )}
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end" sideOffset={8} className="w-96 sm:w-80 p-1.5">
                            <DropdownMenuGroup>
                                <DropdownMenuLabel className="flex items-center justify-between p-2">
                                    <span className="text-sm font-semibold text-foreground">Notifications</span>
                                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">
                                        {unread ? `${notifications.length} new` : "All read"}
                                    </span>
                                </DropdownMenuLabel>
                            </DropdownMenuGroup>
                            
                            <DropdownMenuSeparator />

                            {notifications.map(({ id, icon: Icon, title, text, time, color }) => (
                                <DropdownMenuItem key={id} className="cursor-pointer items-start gap-3 p-2">
                                    <span className={`rounded-full p-2 ${color}`}>
                                        <Icon className="size-4 text-current" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium">{title}</p>
                                        <p className="truncate text-xs text-muted-foreground">{text}</p>
                                        <p className="mt-0.5 text-[11px] text-muted-foreground">{time} ago</p>
                                    </div>
                                    {unread && <span className="mt-1.5 size-2 rounded-full bg-primary" />}
                                </DropdownMenuItem>
                            ))}

                            <DropdownMenuSeparator />

                            <DropdownMenuItem onClick={() => setUnread(false)} className="cursor-pointer justify-center py-2 font-medium text-primary">
                                <CheckCheck /> Mark all as read
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Profile */}
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            className="ml-1 cursor-pointer rounded-full outline-none ring-offset-2 ring-offset-card transition hover:ring-2 hover:ring-primary/50 focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label="Profile menu"
                        >
                            <Avatar className="size-8">
                                <AvatarImage src="https://github.com/evilrabbit.png" alt="User avatar" />
                                <AvatarFallback className="bg-primary text-primary-foreground">AM</AvatarFallback>
                            </Avatar>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" sideOffset={8} className="w-64 p-1.5">
                            <DropdownMenuGroup>
                                <DropdownMenuLabel className="rounded-lg border bg-linear-to-br from-primary/15 to-transparent p-3 font-normal">
                                    <div className="flex items-center gap-3">
                                        <div className="relative shrink-0">
                                            <Avatar className="size-11">
                                                <AvatarImage src="https://github.com/evilrabbit.png" alt="User avatar" />
                                                <AvatarFallback className="bg-primary text-primary-foreground">AM</AvatarFallback>
                                            </Avatar>
                                            <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-popover bg-emerald-500" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-foreground">Dr. Alex Morgan</p>
                                            <p className="truncate text-xs text-muted-foreground">alex@vetia.com</p>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center gap-1.5 border-t pt-2 text-xs font-medium text-primary">
                                        <Stethoscope className="size-3.5" />
                                        Veterinarian
                                    </div>
                                </DropdownMenuLabel>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator />

                            <DropdownMenuGroup>
                                <DropdownMenuItem className="cursor-pointer py-2"><User /> My profile</DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer py-2"><Building2 /> Clinic settings</DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer py-2"><CreditCard /> Billing</DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer py-2"><Settings /> Preferences</DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer py-2"><LifeBuoy /> Help & support</DropdownMenuItem>
                            </DropdownMenuGroup>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem variant="destructive" className="cursor-pointer py-2">
                                <LogOut /> Log out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Mobile menu */}
                    <DropdownMenu>
                        <DropdownMenuTrigger className={`${iconButton} md:hidden`} aria-label="Open navigation menu">
                            <Menu />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="start" sideOffset={8} className="w-56 p-1.5">
                            <DropdownMenuGroup>
                                <DropdownMenuLabel className="text-xs text-muted-foreground">Navigation</DropdownMenuLabel>
                                {links.map(({ label, icon: Icon, active }) => (
                                    <DropdownMenuItem
                                        key={label}
                                        className={`cursor-pointer gap-3 py-2.5 ${active ? "bg-accent font-semibold text-accent-foreground" : ""}`}
                                    >
                                        <Icon />
                                        {label}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    )
}
