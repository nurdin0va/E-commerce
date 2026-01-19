import { useCallback, useState } from "react"

export const useMenuModel = () => {

    const [isModelOpen,setIsModelOpen] = useState<boolean>(false)
    const toggelMenu = useCallback(() => {
     setIsModelOpen((prev) => !prev)
    },[])
    const closeMenu = useCallback(() => {
setIsModelOpen(false)
    },[])
        const openMenu = useCallback(() => {
setIsModelOpen(true)
    },[])
    
    return {
        openMenu,
        closeMenu,
        isModelOpen,
        toggelMenu
    }
}