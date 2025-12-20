"use client"
import {
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "./ui/button"


import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { Input } from "./ui/input"


const formSchema = z.object({
    username: z.string().min(2, { error: 'User Name Most be At Lest 2 Chartcters' }).max(50),
    phone: z.string().min(9).max(20),
    email: z.email({ error: 'Invaled email address!' }),
    location: z.string().min(2),
    role: z.enum(['admin', 'user'])
})

export function SheetDemoMohContent() {
    function onSubmit(values: z.infer<typeof formSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values)
    }


    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "Mohammed Kamal",
            email: 'moh.web.dev@gmail.com',
            location: 'Sudan-Khartom, SD',
            role: 'admin',
            phone: '+249 993-119-408'
        },
    })

    return (

        <SheetContent side="right">
            <SheetHeader>
                <SheetTitle className="mb-4">Edit profile</SheetTitle>
                <SheetDescription>
                    Make changes to your profile here. Click save when you&apos;re done.
                </SheetDescription>
            </SheetHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mx-4">
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Username</FormLabel>
                                <FormControl>
                                    <Input placeholder="User Name" {...field} />
                                </FormControl>
                                <FormDescription>
                                    This is your public display name.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input placeholder="Email" {...field} />
                                </FormControl>
                                <FormDescription>
                                    This is your public display Email.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>User Phone</FormLabel>
                                <FormControl>
                                    <Input placeholder="User Phone" {...field} />
                                </FormControl>
                                <FormDescription>
                                    This is your public display Phone.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="role"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Role</FormLabel>
                                <FormControl>
                                    {/* <Input placeholder="Role" {...field} /> */}
                                    <select name="role" id="role"  className="bg-accent text-muted-foreground">
                                        <option value="role">Role</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </FormControl>
                                <FormDescription>
                                    Onely Admin
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>location</FormLabel>
                                <FormControl>
                                    <Input placeholder="User location" {...field} />
                                </FormControl>
                                <FormDescription>
                                    This is your public display location.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Save changes</Button>
                </form>
            </Form>
            <SheetFooter>
                <SheetClose asChild>
                    <Button variant="outline">Close</Button>
                </SheetClose>
            </SheetFooter>
        </SheetContent>

    )
}

