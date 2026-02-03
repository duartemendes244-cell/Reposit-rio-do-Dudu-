const messages = {
  empty: "Introduz um email válido para receber lembretes.",
  success: "Obrigado! Vamos avisar-te quando houver novidades.",
};

const setupForm = () => {
  const form = document.querySelector("#signup-form");
  const emailInput = document.querySelector("#email");
  const status = document.querySelector(".form-status");

  if (!form || !emailInput || !status) {
    return;
  }

  const clearStatus = () => {
    status.textContent = "";
    status.classList.remove("is-error", "is-success");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = emailInput.value.trim();

    if (!value || !emailInput.checkValidity()) {
      status.textContent = messages.empty;
      status.classList.add("is-error");
      status.classList.remove("is-success");
      emailInput.reportValidity();
      return;
    }

    status.textContent = messages.success;
    status.classList.add("is-success");
    status.classList.remove("is-error");
    form.reset();
  });

  emailInput.addEventListener("input", () => {
    clearStatus();
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupForm);
} else {
  setupForm();
}
