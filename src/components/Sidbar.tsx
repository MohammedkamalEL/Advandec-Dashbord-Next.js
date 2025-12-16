import { Calendar, ChevronDown, ChevronUp,  Home, Inbox,  Plus, ProjectorIcon, RectangleHorizontal, Search, Settings, User2 } from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { allImg } from "@/hooks/type"
import Image from "next/image"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"

// Menu items.
const items = [
    {
        title: "Home",
        url: "#",
        icon: Home,
    },
    {
        title: "Inbox",
        url: "#",
        icon: Inbox,
        rightIcon: '24',
    },
    {
        title: "Calendar",
        url: "#",
        icon: Calendar,
    },
    {
        title: "Search",
        url: "#",
        icon: Search,
    },
    {
        title: "Settings",
        url: "#",
        icon: Settings,
    },
]

export function Sidbar() {
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader className="shadow">
                <SidebarMenu >
                    <SidebarMenuItem >
                        <SidebarMenuButton asChild className="py-5">
                            <Link href='/' >
                                <Image src={allImg.avatar1.src} width={35} height={35} alt="avater" className="rounded-full " />
                                <span className="font-bold ">Mohammed Kamal </span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                {/* <SidebarSeparator /> */}
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                            {item.rightIcon && <SidebarMenuBadge>24</SidebarMenuBadge>}
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>Action Example</SidebarGroupLabel>
                    <SidebarGroupAction>
                        <Plus /> <span className="sr-only">Action Example </span>
                    </SidebarGroupAction>
                    <SidebarContent>
                        <SidebarMenuItem>
                            <SidebarMenuButton><ProjectorIcon /> See All Project</SidebarMenuButton>
                            <SidebarMenuButton><Plus /> Add New Post</SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarContent>
                </SidebarGroup>

                <SidebarGroup>

                    <Collapsible  className="group/collapsible">
                        <SidebarGroup>
                            <SidebarGroupLabel asChild>
                                <CollapsibleTrigger>
                                    Documention
                                    <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                                </CollapsibleTrigger>
                            </SidebarGroupLabel>
                            <CollapsibleContent>
                                <SidebarGroupContent >
                                    <SidebarMenu>
                                        <SidebarMenuItem>
                                            <SidebarMenuButton asChild>
                                                <Link href='/'>
                                                    Intro
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                        <SidebarMenuItem>
                                            <SidebarMenuButton asChild>
                                                <Link href='/'>
                                                    Views
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </CollapsibleContent>
                        </SidebarGroup>
                    </Collapsible>
                </SidebarGroup>

                <SidebarGroup>
                    <SidebarGroupLabel>Nested Items</SidebarGroupLabel>
                    <SidebarMenuItem>
                        <SidebarMenuButton><ProjectorIcon /> All Projets </SidebarMenuButton>
                        <SidebarMenuSub >
                            <Link href='/' >
                                <SidebarMenuSubButton asChild>
                                    <SidebarMenuSubItem>
                                        <Plus /> Add Project
                                    </SidebarMenuSubItem>
                                </SidebarMenuSubButton>
                            </Link>
                        </SidebarMenuSub>
                        <SidebarMenuSub>
                            <SidebarMenuSubItem>
                                <SidebarMenuButton><RectangleHorizontal /> Review Project</SidebarMenuButton>
                            </SidebarMenuSubItem>
                            <SidebarMenuSub>
                                <SidebarMenuSubItem>
                                    <Link href='/'>
                                        <SidebarMenuButton><Plus /> Add Review</SidebarMenuButton>
                                    </Link>
                                </SidebarMenuSubItem>
                            </SidebarMenuSub>
                        </SidebarMenuSub>

                    </SidebarMenuItem>
                </SidebarGroup>

            </SidebarContent>
            <SidebarFooter>

                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu >
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton>
                                    <User2 /> Mohammed Kamal
                                    <ChevronUp className="ml-auto" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="end"
                                className=" mb-5 py-4 px-4  rounded border cursor-pointer"
                            >
                                <DropdownMenuItem className="pr-20 my-2 p-1">
                                    <span>Account</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="my-2  p-1">
                                    <span>Billing</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="my-2 p-1" >
                                    <span>Sign out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar >
    )
}



