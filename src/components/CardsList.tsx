import { part1, part2 } from "@/hooks/data"
import { Card, CardContent, CardHeader } from "./ui/card"
import Image from "next/image"






export default function CardsList({ title }: { title: string }) {
    console.log(title)
    const list = title === 'part1' ? part1 : part2
    return (
        <section>
            <Card className="border-none gap-3 py-0 ">
                <CardHeader className="px-2 ">{title}</CardHeader>
                {list.map(item => (
                    <CardContent key={item.id} className="flex border p-1 rounded-xl shadow-sm">
                        <div className="flex relative items-center gap-2 justify-between w-full p-1" >
                            <Image src={item.img.src} alt="no" width={40} height={40} className="overflow-hidden rounded-full " />
                            <div className="grow">
                                <h1>{item.name}</h1>
                                <p className="text-xs inline-block p-1 rounded border">{item.skils}</p>
                            </div>
                            <span className="text-sm ">{item.num/1000}k</span>
                        </div>
                    </CardContent>
                ))}
            </Card>
        </section>
    )
}
