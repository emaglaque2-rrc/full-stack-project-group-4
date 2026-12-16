import UserInventory from "../user-inventory/user-inventory";
import type { UserPageProps } from "../../types/userPageData";
import { useIsAdmin } from "../../hooks/useIsAdmin";

function UserPage({equipment,users,updateUser,removeRental,createRental,
}: UserPageProps) {
    const isAdmin = useIsAdmin();

    return (
        <section className="user-page">
            <UserInventory
                users={users}
                equipment={equipment ?? []}
                isAdmin={isAdmin}
                updateUser={updateUser}
                removeRental={removeRental}
                createRental={createRental}
            />
        </section>
    );
}

export default UserPage;