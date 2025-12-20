import { BreadcrumbWithCustomSeparator } from "@/components/Breadcum"
import { columns, Payment } from "../payments/Columns"
import { DataTable } from "../payments/data-table"

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  // "pending" | "processing" | "success" | "failed"
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "failed",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Ail Hamed'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "Nioor.com",
      userName: 'Aisha Khaild'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "failed",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Ail Hamed'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "Nioor.com",
      userName: 'Aisha Khaild'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "failed",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Ail Hamed'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "Nioor.com",
      userName: 'Aisha Khaild'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "failed",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Ail Hamed'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "MohammedKamal.com",
      userName: 'Aisha Khaild'
    }, {
      id: "728ed52f",
      amount: 100,
      status: "processing",
      email: "MohammedKamal.com",
      userName: 'mona'
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "success",
      email: "Nioor.com",
      userName: 'Aisha Khaild'
    },
  ]
}

export default async function Userspage() {
    const data = await getData()

  return (
    <section>
      <div className=""><BreadcrumbWithCustomSeparator /></div>
      <div className="container mx-auto py-10">
        <DataTable columns={columns} data={data} />
      </div>
    </section>
  )
}
