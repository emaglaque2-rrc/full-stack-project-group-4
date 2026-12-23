import { useUser } from "@clerk/react";

export function useIsAdmin(): boolean {
    const { isLoaded, isSignedIn, user } = useUser();

    return (
        isLoaded &&
        isSignedIn === true &&
        user?.publicMetadata?.role === "admin"  
    )
}