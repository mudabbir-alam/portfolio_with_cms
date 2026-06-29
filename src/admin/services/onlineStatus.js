import toast from "react-hot-toast";

let offlineToastId = null;

export const showOfflineToast = () => {
if (!offlineToastId) {
    offlineToastId = toast.error("No Internet Connection!", {duration: Infinity});
}
}

export const hideOfflineToast = () => {
    if (offlineToastId) {
        toast.dismiss(offlineToastId);
        offlineToastId = null;
        toast.success("Back Online");
    }
}