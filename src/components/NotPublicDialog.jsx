import { useCallback, useId, useRef } from "react";
import "./NotPublicDialog.css";

// The original protocol sheet PDFs are WorkSafeBC's and are not published with the prototype, so the
// places that used to open one show this instead. A native <dialog> opened with showModal(): the page
// behind is inert, focus stays inside, and Escape closes it.
export function useNotPublicDialog() {
    const ref = useRef(null);
    const id = useId();

    const open = useCallback(() => ref.current?.showModal(), []);
    const close = () => ref.current?.close();

    const dialog = (
        <dialog
            ref={ref}
            className="np-dialog"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-about`}
            onClick={(e) => e.target === e.currentTarget && close()}
        >
            <div className="np-body">
                <h2 id={`${id}-title`}>Not available to public</h2>
                <p id={`${id}-about`}>
                    The original protocol sheet PDFs belong to WorkSafeBC and aren't published with this prototype.
                    Each sheet's hazards, controls and regulations are still shown in the app.
                </p>
                <button type="button" className="np-ok" onClick={close} autoFocus>
                    OK
                </button>
            </div>
        </dialog>
    );

    return { open, dialog };
}
