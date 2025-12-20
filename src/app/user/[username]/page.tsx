import { AreaChare } from "@/components/AreaChare";
import { BreadcrumbWithCustomSeparator } from "@/components/Breadcum";
import CardsList from "@/components/CardsList";
import TooltipMoh from "@/components/Tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { allImg } from "@/hooks/type";
import { BadgeCheck, Citrus, Code2, LucideVote } from "lucide-react";
import {
    Sheet,
    SheetTrigger,
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input";
import { SheetDemoMohContent } from "@/components/SheetMoh";


export default function UserpageDetails() {
    return (
        <section>
            <BreadcrumbWithCustomSeparator />
            <main className=" mt-4 flex flex-col lg:flex-row gap-8">
                <article className="space-y-5 [&>div]:w-full [&>div]:bg-sidebar [&>div]:py-4 [&>div]:px-4 [&>div]:rounded-lg corner w-full lg:w-1/3">

                    <div className="  text-sidebar-foreground">
                        <h1 className="font-medium text-lg">User Badges</h1>
                        <div className="flex items-center gap-3 mt-5">
                            <TooltipMoh text="noor" Icon={Code2} />
                            <TooltipMoh text="Aisha" Icon={LucideVote} />
                            <TooltipMoh text="Mohammed Kamal" Icon={Citrus} />
                            <TooltipMoh text="any text" Icon={BadgeCheck} />
                        </div>
                    </div>

                    <div className="p-3">
                        <div className=" flex justify-between mb-3">
                            <h1>User Info</h1>

                            <Sheet >
                                <SheetTrigger asChild>
                                    {/* <Button variant="outline">Open</Button> */}
                                    <Button variant="outline">Edit User</Button>
                                </SheetTrigger>
                                <SheetDemoMohContent/>
                            </Sheet>

                        </div>
                        <div className="">
                            <h1 className="text-muted-foreground">User Progres</h1>
                            <progress value={70} max={100} className=" w-full mt-4 progres" />
                        </div>
                        <form className="space-y-5 mt-4 ">
                            <h1 className="font-bold [&>span]:font-normal ">Username: <span className="text-muted-foreground">Mohammed Kamal</span></h1>
                            <h1 className="font-bold [&>span]:font-normal ">Email: <span className="text-muted-foreground">moh.web.dev@gmail.com</span></h1>
                            <h1 className="font-bold [&>span]:font-normal ">Location: <span className="text-muted-foreground">Sudan-Khartom</span></h1>
                            <h1 className="font-bold [&>span]:font-normal ">Role <span className="ml-3 bg-foreground text-black py-1  px-2 text-sm rounded-2xl">Admin</span></h1>
                            <h1 className="text-muted-foreground">Joind on 2025-1-1</h1>
                        </form>
                    </div>
                    <div className="">
                        <CardsList title="part1" />
                    </div>
                </article>
                <article className="space-y-5 [&>div]:w-full [&>div]:bg-sidebar [&>div]:py-4 [&>div]:px-4 [&>div]:rounded w-full lg:w-2/3">
                    <div className="">
                        <div className="flex items-center gap-3 mb-3">
                            <Avatar className='cursor-pointer'>
                                <AvatarImage src={allImg.avatar1.src} alt="Avatar" />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <h1>Mohammed Kamal</h1>
                        </div>
                        <p className="text-muted-foreground ">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Modi vitae officia qui consequuntur placeat excepturi quas porro nihil voluptates expedita, ducimus incidunt maxime, architecto eveniet dicta recusandae ut ea aut.</p>
                    </div>
                    <div className="">
                        <AreaChare isexist={false} YAxeas={true}  />
                    </div>
                </article>
            </main>
        </section>
    )
}
