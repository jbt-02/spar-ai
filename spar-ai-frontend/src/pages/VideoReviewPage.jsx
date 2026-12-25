import { useEffect, useRef, useState } from "react";
import "../css/VideoReview.css";

export default function VideoReviewPage({ onAnalyze }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");
  const [dragging, setDragging] = useState(false);
  const [session, setSession] = useState("Sparring");
  const [focus, setFocus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) {
      setUrl("");
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  function selectFile(next) {
    if (!next) return;
    if (!next.type.startsWith("video/")) {
      setError("Choose a video file, such as MP4 or WebM.");
      return;
    }
    setError("");
    setFile(next);
  }

  return (
    <main className="review">
      <header className="review-header">
        <div className="wordmark"><span className="mark">Ⅱ</span> CORNER</div>
        <span className="header-label">Training journal</span>
      </header>

      <section className="review-intro">
        <div className="eyebrow">FILM ROOM <span>/</span> NEW REVIEW</div>
        <h1>Review a session.</h1>
        <p>Upload your footage and tell your coach what to watch for.</p>
      </section>

      <div className="review-layout">
        <section className="viewer-section">
          <div className="section-label">
            <span>01 / Footage</span>
            {file && (
              <button className="text-button"
                onClick={() => inputRef.current?.click()}>
                Replace video
              </button>
            )}
          </div>

          <input ref={inputRef} type="file" accept="video/*" hidden
            onChange={(e) => {
              selectFile(e.target.files?.[0]);
              e.target.value = "";
            }} />

          <div
            className={`viewer ${dragging ? "is-dragging" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              selectFile(e.dataTransfer.files[0]);
            }}
          >
            {url ? (
              <video key={url} src={url} controls playsInline />
            ) : (
              <div className="drop-content">
                <svg width="54" height="42" viewBox="0 0 54 42"
                  fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="50" height="38" rx="3"
                    stroke="currentColor" strokeWidth="1.5" />
                  <path d="M2 10H52M2 32H52M12 2V10M22 2V10M32 2V10M42 2V10M12 32V40M22 32V40M32 32V40M42 32V40"
                    stroke="currentColor" strokeWidth="1.5" />
                  <path d="M23 15L34 21L23 27V15Z" fill="currentColor" />
                </svg>
                <h2>{dragging ? "Drop your footage" : "Drop your video here"}</h2>
                <button className="browse"
                  onClick={() => inputRef.current?.click()}>
                  Browse files
                </button>
                <small>Video stays on your device until you analyze it.</small>
              </div>
            )}
          </div>
          {file && <div className="file-info">
            <span>{file.name}</span>
            <span>{(file.size / 1024 / 1024).toFixed(1)} MB</span>
          </div>}
          {error && <p className="error" role="alert">{error}</p>}
        </section>

        <aside className="session-panel">
          <div className="section-label">02 / Session notes</div>
          <label htmlFor="session">Session type</label>
          <select id="session" value={session}
            onChange={(e) => setSession(e.target.value)}>
            <option>Sparring</option>
            <option>Shadowboxing</option>
            <option>Bag work</option>
            <option>Pad work</option>
          </select>

          <label htmlFor="focus">Coaching focus</label>
          <textarea id="focus" rows={4} cols={20} value={focus}
            onChange={(e) => setFocus(e.target.value)}
            placeholder="What should the coach look for?" />

          <button className="analyze" disabled={!file || !onAnalyze}
            onClick={() => onAnalyze({ file, session, focus })}>
            Analyze footage <span aria-hidden="true">↗</span>
          </button>
          <p className="panel-note">
            {onAnalyze ? "Your local coaching pipeline will review the footage."
              : "Connect your local analysis API to enable reviews."}
          </p>
        </aside>
      </div>
    </main>
  );
}
