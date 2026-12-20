/** Owns the consent dialog and gates access to file or camera controls. */
export function createConsentDialog() {
  const dialog = document.querySelector("#consentDialog");
  const checkbox = document.querySelector("#consentCheckbox");
  const acceptButton = document.querySelector("#acceptConsentButton");
  const cancelButton = document.querySelector("#cancelConsentButton");
  let resolvePendingAction = null;

  function close(accepted) {
    dialog.hidden = true;
    const resolve = resolvePendingAction;
    resolvePendingAction = null;
    resolve?.(accepted);
  }

  checkbox.addEventListener("change", () => {
    acceptButton.disabled = !checkbox.checked;
  });

  acceptButton.addEventListener("click", () => {
    if (checkbox.checked) close(true);
  });

  cancelButton.addEventListener("click", () => close(false));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dialog.hidden) close(false);
  });

  return {
    request() {
      checkbox.checked = false;
      acceptButton.disabled = true;
      dialog.hidden = false;
      checkbox.focus();
      return new Promise((resolve) => {
        resolvePendingAction = resolve;
      });
    },
  };
}
