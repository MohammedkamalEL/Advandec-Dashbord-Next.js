"use client"

import { cn } from "@/lib/utils"
import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select } from "react-day-picker"
import { table } from "console"


// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
    id: string
    amount: number
    status: "pending" | "processing" | "success" | "failed"
    email: string,
    userName: string

}

export const columns: ColumnDef<Payment>[] = [
    {
        id: 'select',
        // header: ({ table }) => (
        //     <input type="checkbox"  onChange={(value)=> table.toggleAllPageRowsSelected(!value)} checked={
        //         table.getIsAllPageRowsSelected()||
        //         (table.getIsSomePageRowsSelected() && 'inderetriminate')}/>
        // ),
        cell: ({ row }) => (
            // <input type="checkbox" onChange={(value)=> row.toggleSelected(!value)} checked={row.getIsSelected()}/>
            <input type="checkbox"  />
        )
    },
    {
        accessorKey: 'userName',
        header: 'User'
    },
    {
        accessorKey: "email",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Email
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue('status')
            return (
                <div className={cn('p-1.5 rounded-md w-max text-xs',
                    status === 'pending' && 'bg-yellow-500/40',
                    status === 'processing' && 'bg-gray-500/40',
                    status === 'failed' && 'bg-red-500/40',
                    status === 'success' && 'bg-green-500/40',
                )}>{status as string}</div>
            )
        }
    },
    {
        accessorKey: "amount",
        header: () => <div className="text-center">Amount</div>,
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"))
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(amount)

            return <div className="text-center font-medium">{formatted}</div>
        },
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const payment = row.original
            return (
                <DropdownMenu >
                    <DropdownMenuTrigger asChild >
                        <Button variant="ghost" className="h-8 w-8 p-0  ">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="center">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                            onClick={() => navigator.clipboard.writeText(payment.id)}
                        >
                            Copy payment ID
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View customer</DropdownMenuItem>
                        <DropdownMenuItem>View payment details</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]