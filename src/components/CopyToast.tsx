export function CopyToast({ visible, message }: { visible: boolean; message: string }) {
  return (
    <div aria-live="polite" className={`copy-toast ${visible ? "copy-toast-visible" : ""}`}>
      {message}
    </div>
  );
}
