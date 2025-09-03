import Swal from "sweetalert2";

export default function Swealert({ message, icon,text }) {
  function Alert() {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      },
    });
    return Toast.fire({
      icon: icon,
      title: message,
      text:text
    });
  }
  return Alert();
}
