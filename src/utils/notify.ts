import Swal from "sweetalert2";

export const notify = {
  success(title: string, text?: string) {
    return Swal.fire({
      title,
      text,
      icon: "success",
      timer: 1600,
      showConfirmButton: false,
    });
  },

  error(title: string, text?: string) {
    return Swal.fire({
      title,
      text,
      icon: "error",
    });
  },

  confirm(title: string, text: string) {
    return Swal.fire({
      title,
      text,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444",
    });
  },
};
