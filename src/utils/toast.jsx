import { toast } from "react-toastify";

export const showInfo = (message)=>{
    toast.info(message, {icon: "ℹ️"});
};

export const showSuccess = (message)=>{
    toast.success(message);
};

export const showError = (message)=>{
    toast.error(message);
};