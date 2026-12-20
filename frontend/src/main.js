import { createConsentDialog } from "./consent.js";
import { createPhotoCapture } from "./photo-capture.js";

const consentDialog = createConsentDialog();
createPhotoCapture({ consentDialog });
