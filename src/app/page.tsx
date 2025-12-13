import { AreaChare } from "@/components/AreaChare";
import { BarChare } from "@/components/BarChare";
import { ChartPieDonutText } from "@/components/ChartPieDonutText";
// 1:13
export default function Home() {
  return (
    <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-4 gap-4 [&>div]:bg-primary-foreground [&>div]:p-4 [&>div]:rounded-2xl">
      <div className="xl:col-span-2"><BarChare /></div>
      <div className="">Text </div>
      <div className=""><ChartPieDonutText/> </div>
      <div className="">Text </div>
      <div className="xl:col-span-2"><AreaChare/> </div>
      <div className="">Text </div>
    </div>
  );
}
