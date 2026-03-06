import { TbCheck, TbX } from "react-icons/tb"

interface NotificationLoginProps {
    type: "success" | "error" | null
    visible: boolean
}

export default function NotificationLogin({ type, visible }: NotificationLoginProps) {
    if (!visible || !type) return null

    return (
        <>
            {type === 'success' ? <TbCheck color="#4ba348"/> : <TbX color="#c74242"/>}
        </>
    )
}