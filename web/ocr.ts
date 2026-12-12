// On-device OCR for "Explain a letter": tesseract.js with the Hebrew model, all served from this
// site (dist/ocr/, copied at build time by vite.config.ts). Loaded only when a photo is chosen.
// Nothing goes to another site: the worker, the recognition engine and the language data are
// local files, the worker is not a blob (the page's CSP allows only this site's scripts), and the
// language data is not cached in IndexedDB.

type Progress = (status: "loading" | "reading", progress: number) => void;

let ready: Promise<import("tesseract.js").Worker> | null = null;
let onProgress: Progress = () => {};

/** The letter's text, read from a photo on this device. */
export async function readLetterImage(file: Blob, progress: Progress): Promise<string> {
  onProgress = progress;
  progress("loading", 0);
  if (!ready) {
    const base = new URL("./ocr/", document.baseURI).href;
    ready = import("tesseract.js").then(({ createWorker, OEM }) =>
      createWorker("heb", OEM.LSTM_ONLY, {
        workerPath: `${base}worker.min.js`,
        corePath: `${base}core`,
        langPath: `${base}lang`,
        workerBlobURL: false,
        cacheMethod: "none",
        gzip: true,
        logger: (m: { status: string; progress: number }) => {
          if (m.status === "recognizing text") onProgress("reading", m.progress);
        },
      }),
    );
    ready.catch(() => (ready = null)); // let a later photo try again
  }
  const worker = await ready;
  const { data } = await worker.recognize(file);
  return data.text;
}
