const TOAST_READY_EVENT = "mh:toast-ready";

export const showSuccessToast = async (message, options) => {
  window.dispatchEvent(new Event(TOAST_READY_EVENT));
  try {
    const { default: toast } = await import("react-hot-toast");
    toast.success(message, options);
    return true;
  } catch (error) {
    console.error("Failed to load or display success toast.", error);
    return false;
  }
};
