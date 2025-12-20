import { LogOut, Plus, Settings, SquareMenu, User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage, } from '@/components/ui/avatar'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Link from 'next/link'
import { allImg } from '@/hooks/type'
import { ModeToggle } from './ModeToggle'
import {  SidebarTrigger } from './ui/sidebar'
// import { Button } from './ui/button'

export default function Navbar() {
    // const {toggleSidebar}= useSidebar();
    return (
        <nav className=" w-full flex p-3 items-center justify-between  sticky top-0 bg-background z-10">
            {/* left side */}
            <SidebarTrigger />
            {/* <Button variant='outline' onClick={toggleSidebar}> <Clipboard/> click me</Button> */}
            {/* right side */}
            <div className=" flex gap-3 items-center">
                <Link href='/'>
                    Dashboard
                </Link>

                <ModeToggle />
                <SquareMenu size={35} className='shadow  rounded cursor-pointer p-2' />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Avatar className='cursor-pointer'>
                            <AvatarImage src={allImg.avatar1.src} alt="Avatar" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="start" sideOffset={11}>
                        <DropdownMenuLabel> My Account </DropdownMenuLabel>
                        <DropdownMenuGroup>
                            <DropdownMenuItem>
                                <User className='size-[1.2rem] mr-2' />
                                Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Settings className='size-[1.2rem] mr-2' />
                                Setting
                            </DropdownMenuItem>
                            <DropdownMenuItem variant='destructive'>
                                <LogOut className='size-[1.2rem] mr-2' />
                                LogOut
                                <DropdownMenuShortcut>CTRL + U</DropdownMenuShortcut>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>


            </div>
        </nav>
    )
}
