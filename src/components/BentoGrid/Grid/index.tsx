import Card from "../Card"
import img from '../../../../public/image.png'
import img2 from '../../../../public/image2.png'
import Editor from "@monaco-editor/react"

export default function Grid() {
    return (
        <div className="flex flex-col w-full gap-[12px] mb-[15px]">
            <div className="flex flex-row gap-[12px]">
                <Card width="60%" height="40vh" isEmpty content={
                    <Editor
                        height="100%"
                        defaultLanguage="javascript"
                        theme="vs-dark"
                        options={{
                            fontSize: 14,
                            fontFamily: "'JetBrains Mono', monospace",
                            minimap: { enabled: false },
                            formatOnPaste: true,
                            automaticLayout: true,
                            lineNumbers: "on",
                            scrollBeyondLastLine: false,
                            padding: { top: 16 },
                            placeholder: "// Cole seu código aqui, faça upload de um arquivo\n// ou escreva do zero...",
                        }}
                    />
                } />
                <Card width="40%" height="40vh" img={img.src} isEmpty={false} paraph="Seu código, no próximo nível. A IA analisa, corrige e otimiza em segundos." />
            </div>
            <div className="flex flex-row gap-[12px]">
                <Card width="40%" height="40vh" img={img2.src} isEmpty={false} paraph="Visualize o crescimento dos seus snippets e o impacto do assistente no seu fluxo." />
                <Card width="60%" height="40vh" isEmpty />
            </div>
        </div>
    )
}