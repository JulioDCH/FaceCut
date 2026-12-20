const MAX_IMAGE_SIZE = 12 * 1024 * 1024;
const SUPPORTED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

/** Owns the in-memory file preview and browser camera lifecycle. */
export function createPhotoCapture({ consentDialog }) {
  const uploadButton = document.querySelector("#uploadButton");
  const cameraButton = document.querySelector("#cameraButton");
  const photoInput = document.querySelector("#photoInput");
  const previewPanel = document.querySelector("#previewPanel");
  const photoPreview = document.querySelector("#photoPreview");
  const cameraPreview = document.querySelector("#cameraPreview");
  const usePhotoButton = document.querySelector("#usePhotoButton");
  const removePhotoButton = document.querySelector("#removePhotoButton");
  const statusMessage = document.querySelector("#statusMessage");

  let cameraStream = null;
  let previewUrl = null;

  function showStatus(message) {
    statusMessage.textContent = message;
  }

  function stopCamera() {
    cameraStream?.getTracks().forEach((track) => track.stop());
    cameraStream = null;
    cameraPreview.srcObject = null;
  }

  function clearPreview() {
    stopCamera();
    if (previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    photoPreview.removeAttribute("src");
    photoPreview.hidden = true;
    cameraPreview.hidden = true;
    previewPanel.hidden = true;
    photoInput.value = "";
  }

  function displayImage(url, message) {
    stopCamera();
    photoPreview.src = url;
    photoPreview.hidden = false;
    cameraPreview.hidden = true;
    previewPanel.hidden = false;
    usePhotoButton.textContent = "Continuar con esta foto";
    showStatus(message);
  }

  async function chooseFile() {
    if (await consentDialog.request()) photoInput.click();
  }

  async function startCamera() {
    if (!(await consentDialog.request())) return;

    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      cameraPreview.srcObject = cameraStream;
      cameraPreview.hidden = false;
      photoPreview.hidden = true;
      previewPanel.hidden = false;
      usePhotoButton.textContent = "Tomar foto";
      showStatus("Cámara activa. La vista solo se muestra en esta sesión.");
    } catch (error) {
      const message = error.name === "NotAllowedError"
        ? "No se concedió permiso para la cámara. Puedes subir una foto en su lugar."
        : "No se pudo abrir la cámara. Prueba subir una foto.";
      showStatus(message);
    }
  }

  function handleFileSelection(event) {
    const [file] = event.target.files ?? [];
    if (!file) return;

    if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
      showStatus("Elige una imagen JPG, PNG o WebP.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      showStatus("La imagen debe pesar menos de 12 MB.");
      return;
    }

    clearPreview();
    previewUrl = URL.createObjectURL(file);
    displayImage(previewUrl, "Foto lista para analizar. La imagen sigue solo en esta sesión.");
  }

  function capturePhoto() {
    if (!cameraStream) {
      showStatus("La foto está lista. El análisis facial se incorporará en la siguiente etapa.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = cameraPreview.videoWidth;
    canvas.height = cameraPreview.videoHeight;
    canvas.getContext("2d").drawImage(cameraPreview, 0, 0);
    displayImage(canvas.toDataURL("image/jpeg", 0.88), "Foto capturada. La imagen sigue solo en esta sesión.");
  }

  uploadButton.addEventListener("click", chooseFile);
  cameraButton.addEventListener("click", startCamera);
  photoInput.addEventListener("change", handleFileSelection);
  usePhotoButton.addEventListener("click", capturePhoto);
  removePhotoButton.addEventListener("click", () => {
    clearPreview();
    showStatus("Foto quitada de esta sesión.");
  });
  window.addEventListener("pagehide", stopCamera);

  return { clearPreview };
}
