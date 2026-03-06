import { useState, useRef } from "react";

interface NotificationState {
    type: "success" | "error" | null,
    visible: boolean
}

export function useNotificationLogin() {
    const [notificationLogin, setNotificationLogin] = useState<NotificationState>({ type: null, visible: false })
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    function showNotificationLogin(type: "success" | "error" | null) {
        if(timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }

        setNotificationLogin({ type, visible: true })

        timeoutRef.current = setTimeout(() => setNotificationLogin(nl => ({ ...nl, visible: false })), 5000)
        
    }

    return { notificationLogin, showNotificationLogin }
}