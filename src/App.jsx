import useUsers from "./hoocks/useUsers";
import Loader from "./components/Loader";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App(){
    const {users, isLoading, hasError, refetch}=useUsers();

    return (
        <div style={{padding: 40}}>
            <ToastContainer position="top-right"/>
            <h1>Axios Instance Demo</h1>
            <h3>User List:</h3>
            {isLoading ? (
                <p><Loader /></p>
            ) : (
                <>
                    <ul>
                        {users.map((user)=>(
                            <li key={user.id}>{user.name}</li>
                        ))}
                    </ul>

                    {(hasError || users.length === 0) && (
                        <button onClick={refetch} type="button">
                            Retry
                        </button>
                    )}
                </>
            )}
            

        </div>
    );
}