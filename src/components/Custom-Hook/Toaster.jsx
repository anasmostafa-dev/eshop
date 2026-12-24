import { Toaster } from "react-hot-toast";

const AppToaster = () => {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#1e293b",
          color: "#fff",
          fontSize: "12px",
          borderRadius: "12px",
        },
      }}
    />
  );
};

export default AppToaster;
