import { useEffect, useRef, useState, type ChangeEvent } from "react";
import type { NormalizedLandmark } from "@mediapipe/tasks-vision";
import { ConsentDialog } from "./ConsentDialog";
import { LandmarkOverlay } from "./LandmarkOverlay";
import { detectFaceLandmarks } from "../services/faceLandmarker";

const MAX_IMAGE_SIZE = 12 * 1024 * 1024;
const SUPPORTED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
type PendingAction = "upload" | "camera" | null;

export function PhotoCapture() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [status, setStatus] = useState("");
  const [landmarks, setLandmarks] = useState<NormalizedLandmark[] | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    if (!cameraStream || !videoRef.current) return;
    videoRef.current.srcObject = cameraStream;
    return () => cameraStream.getTracks().forEach((track) => track.stop());
  }, [cameraStream]);

  useEffect(() => {
    return () => {
      if (photoUrl?.startsWith("blob:")) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  function requestConsent(action: Exclude<PendingAction, null>) {
    setPendingAction(action);
    setDialogOpen(true);
  }

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      setPhotoUrl(null);
      setCameraStream(stream);
      setStatus("Cámara activa. La vista solo se muestra en esta sesión.");
    } catch (error) {
      const message = error instanceof DOMException && error.name === "NotAllowedError"
        ? "No se concedió permiso para la cámara. Puedes subir una foto en su lugar."
        : "No se pudo abrir la cámara. Prueba subir una foto.";
      setStatus(message);
    }
  }

  function resolveConsent(accepted: boolean) {
    setDialogOpen(false);
    const action = pendingAction;
    setPendingAction(null);
    if (!accepted) return;

    if (action === "upload") fileInputRef.current?.click();
    if (action === "camera") void startCamera();
  }

  function handleFileSelection(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!SUPPORTED_IMAGE_TYPES.has(file.type)) {
      setStatus("Elige una imagen JPG, PNG o WebP.");
      event.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setStatus("La imagen debe pesar menos de 12 MB.");
      event.target.value = "";
      return;
    }

    setCameraStream(null);
    setLandmarks(null);
    setPhotoUrl(URL.createObjectURL(file));
    setStatus("Foto lista para analizar. La imagen sigue solo en esta sesión.");
  }

  function capturePhoto() {
    const video = videoRef.current;
    if (!cameraStream || !video || video.videoWidth === 0) {
      setStatus("Espera a que aparezca la vista de cámara para tomar la foto.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    setPhotoUrl(canvas.toDataURL("image/jpeg", 0.88));
    setLandmarks(null);
    setCameraStream(null);
    setStatus("Foto capturada. La imagen sigue solo en esta sesión.");
  }

  function removePhoto() {
    if (photoUrl?.startsWith("blob:")) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    setLandmarks(null);
    setCameraStream(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setStatus("Foto quitada de esta sesión.");
  }

  async function analyzePhoto() {
    const image = imageRef.current;
    if (!image?.complete || image.naturalWidth === 0) {
      setStatus("Espera a que termine de cargar la foto y vuelve a intentarlo.");
      return;
    }

    setAnalyzing(true);
    setLandmarks(null);
    setStatus("Detectando puntos faciales en este dispositivo…");
    try {
      const detected = await detectFaceLandmarks(image);
      if (!detected) {
        setStatus("No encontramos un rostro claro. Prueba una foto frontal, bien iluminada y sin el rostro cubierto.");
        return;
      }
      setLandmarks(detected);
      setStatus(`Detectamos ${detected.length} puntos faciales. El procesamiento se realizó en este dispositivo.`);
    } catch {
      setStatus("No se pudo cargar el detector facial. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <section className="analysis-section" id="analizar" aria-labelledby="analysis-title">
      <div className="section-heading">
        <div>
          <h2 id="analysis-title">Empecemos con tu foto</h2>
          <p>Usa una foto de frente, con buena luz y el rostro despejado.</p>
        </div>
      </div>

      <div className="capture-panel">
        <div className="capture-copy">
          <div className="panel-title">Una foto para conocer tu estilo</div>
          <div className="panel-description">Puedes elegir una imagen de tu dispositivo o usar tu cámara.</div>
        </div>
        <div className="capture-controls">
          <button className="button button-secondary" type="button" onClick={() => requestConsent("upload")}>
            ↑&nbsp; Subir foto
          </button>
          <button className="button button-secondary" type="button" onClick={() => requestConsent("camera")}>
            ◎&nbsp; Usar cámara
          </button>
          <input
            ref={fileInputRef}
            className="visually-hidden"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Seleccionar una foto"
            onChange={handleFileSelection}
          />
        </div>
        <p className="status-message" role="status" aria-live="polite">{status}</p>
      </div>

      {(photoUrl || cameraStream) && (
        <div className="preview-panel">
          {photoUrl && (
            <div className="image-stage">
              <img ref={imageRef} src={photoUrl} alt="Vista previa de tu foto seleccionada" />
              {landmarks && imageRef.current && <LandmarkOverlay image={imageRef.current} landmarks={landmarks} />}
            </div>
          )}
          <video ref={videoRef} autoPlay playsInline muted hidden={!cameraStream} />
          <div className="preview-actions">
            {cameraStream && (
              <button className="button button-primary" type="button" onClick={capturePhoto}>
                Tomar foto
              </button>
            )}
            {photoUrl && (
              <button className="button button-primary" type="button" onClick={() => void analyzePhoto()} disabled={analyzing}>
                {analyzing ? "Analizando…" : landmarks ? "Volver a detectar rostro" : "Detectar puntos faciales"}
              </button>
            )}
            <button className="button button-secondary" type="button" onClick={removePhoto}>
              Quitar foto
            </button>
          </div>
        </div>
      )}

      <p className="privacy-note">
        Tu imagen se procesa en esta sesión y no se guarda. Antes de abrir la cámara o seleccionar una foto, te explicaremos el uso.
      </p>
      <div className="next-steps">
        <strong>Lo que sigue:</strong> detectaremos puntos faciales, estimaremos la forma del rostro y mostraremos cortes sugeridos. El resultado será una recomendación aproximada, no un diagnóstico. El probador virtual llegará en una etapa posterior.
      </div>

      <ConsentDialog open={dialogOpen} onResolve={resolveConsent} />
    </section>
  );
}
