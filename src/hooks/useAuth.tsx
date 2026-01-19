import { useContext } from "react";
import { AuthContext } from "../context/authProvider";

export default function useAuth() {
    const context = useContext(AuthContext);
    if(!context) throw new Error("can;t use auth outside context");

    return context;
}
