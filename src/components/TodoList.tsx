"use client"
import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { Card, CardContent } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Calendar1 } from "lucide-react";

export default function TodoList() {
    const [date, setDate] = useState<Date>(new Date());
    const [open, setopen] = useState<boolean>(false);
    return (
        <section>
            <aside>
                <h1 className="my-3 text-lg font-medium">Todo List</h1>
                <Popover open={open} onOpenChange={setopen}>
                    <PopoverTrigger asChild className="w-full mb-2">
                        <Button><Calendar1 /> {date ? date.toLocaleDateString() : 'Select Data'}</Button>
                    </PopoverTrigger>
                    <PopoverContent>
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(data) => {
                                setDate(data)
                                setopen(false)
                            }}
                            className="rounded-lg border"
                            required
                        />
                    </PopoverContent>
                </Popover>
            </aside>
            <article className="max-h-[400px] overflow-scroll scroll-hide mt-3 hi-scrool flex flex-col gap-3">
                <Card className="  duration-500 py-3">
                    <CardContent className="flex items-center gap-4 ">
                        <Checkbox id="item" />
                        <label htmlFor="item" className="  text-muted-foreground">Accept terms and conditions</label>
                    </CardContent>
                </Card>
                <Card className="  duration-500">
                    <CardContent className="flex items-center gap-4">
                        <Checkbox id="item" />
                        <label htmlFor="item" className="  text-muted-foreground"> By clicking this checkbox, you agree to the terms and conditions.</label>
                    </CardContent>
                </Card>
                <Card className="  duration-500">
                    <CardContent className="flex items-center gap-4">
                        <Checkbox id="item" />
                        <label htmlFor="item" className="  text-muted-foreground">Enable notifications</label>
                    </CardContent>
                </Card>
                <Card className="  duration-500">
                    <CardContent className="flex items-center gap-4">
                        <Checkbox id="item" />
                        <label htmlFor="item" className="  text-muted-foreground">You can enable or disable notifications at any time.
                        </label>
                    </CardContent>
                </Card>
                <Card className="  duration-500">
                    <CardContent className="flex items-center gap-4">
                        <Checkbox id="item" />
                        <label htmlFor="item" className="  text-muted-foreground">Accept terms and conditions</label>
                    </CardContent>
                </Card>
                <Card className="  duration-500">
                    <CardContent className="flex items-center gap-4">
                        <Checkbox id="item" />
                        <label htmlFor="item" className="  text-muted-foreground">You can enable or disable notifications at any time.</label>
                    </CardContent>
                </Card>

            </article>
        </section>
    )
}





