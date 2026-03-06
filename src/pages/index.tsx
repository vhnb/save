import Button from "@/components/Button";
import { TbCheck } from "react-icons/tb";
import Grid from "@/components/BentoGrid/Grid";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-[100vh]">
      <div className="flex items-start justify-center w-[90%] max-w-[650px] z-[0] flex-col">
        <h1 className="text-[80px] font-semibold leading-none mb-[12px] mt-[80px]">The <span className="text-[#FF9A3C]">Save</span></h1>
        <h2 className="text-[20px] mb-[12px] leading-none">Snippets Assisted by Virtual Engine</h2>
        <p className="text-[14px] text-[#b3b3b3] mb-[12px]">Armazene e gerencie seus trechos de código com o suporte de um assistente virtual inteligente para correções e melhorias.</p>
        <div className="flex flex-row gap-[12px] mb-[12px]">
          <Button hasHref text="Acessar" variant="default" isIconButton={false} href="/login"/>
          <Button hasHref text="Saiba mais" variant="outline" isIconButton={false}/>
        </div>
        <Grid />
      </div>
    </main>
  );
}
