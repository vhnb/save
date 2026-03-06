import { ReactNode } from "react"

interface CardProps {
    className?: string,
    content?: ReactNode,
    height?: string,
    width?: string,
    isEmpty?: boolean,
    img?: string,
    paraph?: string
}

export default function Card({ className, content, height, width, isEmpty, img, paraph }: CardProps) {
    return (
        <article className={`relative border border-[#131313f3] ${isEmpty === false ? 'p-[12px] flex items-end justify-center' : className}`} style={{ height, width }}>
            {isEmpty === true ? (
                <>
                    {content}
                </>
            ) : (
                <>
                    <img src={img} alt="Image Save" className="absolute inset-0 w-full h-full object-cover brightness-20" />
                    <p className="relative z-10 text-[12px] md:text-[15px] tabular-nums">{paraph}</p>
                </>
            )}
        </article>
    )
}