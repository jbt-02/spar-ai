import VideoReview from "./pages/VideoReviewPage";

export default function App() {
  async function analyze({ file, session, focus }) {
    const body = new FormData();
    body.append("video", file);
    body.append("session_type", session);
    body.append("focus", focus);

    const response = await fetch("http://localhost:8000/api/reviews", {
      method: "POST",
      body
    });

    if (!response.ok) throw new Error("Could not start review");
    return response.json();
  }

  return <VideoReview onAnalyze={analyze} />;
}
