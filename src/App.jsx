import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import CodeEditor from "./componets/CodeEditor";
import Feedback from "./componets/Feedback";
import Header from "./componets/Header";

function App() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState("");
  const [feedback, setFeedback] = useState(false);
  const handlereview = async () => {
    if (!code.trim()) {
      alert("Please enter some code to review.");
      return;
    }
    setLoading(true);
    try {
       const response = await fetch("http://localhost:5000/api/v1/review", {
        method:"POST",
        headers:{
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ code }), 
      });
      const data = await response.json(); 
      setLoading(false);
      if(data.success)
      {
        setFeedback(data.feedback);
      
      }
      else{
        setFeedback("Failed to generate review.");
      }
    } catch (error) {
      console.error("Error generating review:", error);
      setFeedback("Failed to generate review.");
      setLoading(false);
    }
  };

  return (
    <>
      <div className=" min-h-screen bg-slate-900 text-slate-100 p-0 front-sans">
       <Header/>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
          <CodeEditor
            code={code}
            setCode={setCode}
            loading={loading}
            onReview={handlereview}
          />
          <div className="bg-slate-800/50 p-6 rounded-xl  border border-slate-700 h-full overflow-auto max-h-[530px]">
            <Feedback feedback={feedback} loading={loading} />
          </div>
          <pre className=" whitespace-pre-wrap text-slate-300 font-sans leading-relaxed"></pre>
        </div>
      </div>
    </>
  );
}

export default App;
