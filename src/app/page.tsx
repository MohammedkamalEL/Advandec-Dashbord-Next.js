import { AreaChare } from "@/components/AreaChare";
import { BarChare } from "@/components/BarChare";
import CardsList from "@/components/CardsList";
import { ChartPieDonutText } from "@/components/ChartPieDonutText";
import TodoList from "@/components/TodoList";
// 2:17
export default function Home() {
  return (
    <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-4 gap-4 [&>div]:bg-primary-foreground [&>div]:p-4 [&>div]:rounded-2xl">
      <div className="xl:col-span-2"><BarChare /></div>
      <div className=""><CardsList title="part1"/> </div>
      <div className=""><ChartPieDonutText/> </div>
      <div className=""><TodoList/> </div>
      <div className="xl:col-span-2"><AreaChare isexist={true}/> </div>
      <div className=""><CardsList title="part2"/> </div>
    </div>
  );
}
