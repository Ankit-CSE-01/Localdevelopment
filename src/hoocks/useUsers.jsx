import { useEffect, useState } from "react";
import api from "../api/axios";
import { showError, showInfo, showSuccess } from "../utils/toast";

export default function useUsers() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasError, setHasError] = useState(false);

    async function fetchUsers() {
        setIsLoading(true);
        setHasError(false);
        try {
            showInfo("Fetching users...");

            const response = await api.get("/users");

            setUsers(response.data);

            showSuccess("Users loaded successfully!");
        } catch (error) {
            const isOffline =
                (typeof navigator !== "undefined" && !navigator.onLine) ||
                error?.code === "ERR_NETWORK" ||
                error?.message === "Network Error";

            setHasError(true);
            showError(
                isOffline
                    ? "You are offline. Please check your internet connection."
                    : "Failed to fetch users"
            );
            console.error(error);
        }
        finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    return { users, isLoading, hasError, refetch: fetchUsers };
}