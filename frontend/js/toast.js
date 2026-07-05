function showToast(message, type = "success") {
    Toastify({
        text: message,
        duration: 4000,
        gravity: "top",
        position: "right",
        close: true,
        stopOnFocus: true,
        style: {
            background: type === "success"
                ? "#16a34a"
                : "#dc2626"
        }
    }).showToast();
}