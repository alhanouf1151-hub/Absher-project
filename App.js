import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  const analyzeMessage = () => {
      if (message.includes("رابط") ||
        message.includes("جائزة")||
        message.includes("جائزه")||
        message.includes("مسابقة")||
        message.includes("مسابقه")||
        message.includes("هويه")||
        message.includes("الهويه")||
        message.includes("موقع")||
         message.includes("تحويل")||
        message.includes("نفاذ") ||
        message.includes("ابشر") ||
        message.includes("أبشر") ||
        message.includes("رمز") )
        {
      setResult("⚠️  أحذر الرسالة مشبوهة");}
    else 
      {
      setResult("✔️ الرسالة آمنة");
    }
  };

  return (
    <div className="App">
      <h2>تحليل الرسائل</h2>
      <textarea
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="أدخل الرسالة هنا"
      />
      <br />
      <button onClick={analyzeMessage}>تحليل</button>
      <h3>{result}</h3>
    </div>
  );
  

}
export default App;