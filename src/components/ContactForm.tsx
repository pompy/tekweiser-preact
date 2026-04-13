import { useState } from "preact/hooks";

export default function ContactForm() {
  const [status, setStatus] = useState<"IDLE" | "SENDING" | "SUCCESS" | "ERROR">("IDLE");

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    setStatus("SENDING");

    const formData = new FormData(e.currentTarget as HTMLFormElement);

    try {
      const response = await fetch("https://tekweiser.com/send-email.php", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setStatus("SUCCESS");
      } else {
        setStatus("ERROR");
      }
    } catch (err) {
      setStatus("ERROR");
    }
  };

  if (status === "SUCCESS") {
    return (
      <div class="bg-blue-600 p-20 text-white text-center animate-pulse">
        <h2 class="text-4xl font-black uppercase mb-4">Message Sent.</h2>
        <p class="font-bold tracking-widest uppercase text-xs">We will get back to you shortly.</p>
        <button onClick={() => setStatus("IDLE")} class="mt-8 border-b-2 border-white pb-1 text-[10px] font-black uppercase">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="flex flex-col gap-2">
        <label class="text-[10px] font-black uppercase tracking-widest text-gray-400">Full Name</label>
        <input 
          name="fullname"
          type="text" 
          required
          placeholder="JOHN DOE" 
          class="p-5 bg-slate-50 border border-black/5 focus:border-blue-600 outline-none font-bold uppercase text-sm tracking-widest transition-all"
        />
      </div>
      <div class="flex flex-col gap-2">
        <label class="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Address</label>
        <input 
          name="email"
          type="email" 
          required
          placeholder="info@tekweiser.com" 
          class="p-5 bg-slate-50 border border-black/5 focus:border-blue-600 outline-none font-bold uppercase text-sm tracking-widest transition-all"
        />
      </div>
      <div class="flex flex-col gap-2 md:col-span-2">
        <label class="text-[10px] font-black uppercase tracking-widest text-gray-400">Interest / Service</label>
        <select name="service" class="p-5 bg-slate-50 border border-black/5 focus:border-blue-600 outline-none font-bold uppercase text-sm tracking-widest transition-all appearance-none">
          <option>CUSTOM WEB APPLICATION</option>
          <option>AI AGENT AUTOMATION</option>
          <option>MOBILE APP DEVELOPMENT</option>
          <option>WEB DESIGN & SEO</option>
        </select>
      </div>
      <div class="flex flex-col gap-2 md:col-span-2">
        <label class="text-[10px] font-black uppercase tracking-widest text-gray-400">Your Message</label>
        <textarea 
          name="message"
          rows={6} 
          required
          placeholder="TELL US ABOUT YOUR PROJECT..." 
          class="p-5 bg-slate-50 border border-black/5 focus:border-blue-600 outline-none font-bold uppercase text-sm tracking-widest transition-all"
        ></textarea>
      </div>
      <div class="md:col-span-2">
        <button 
          disabled={status === "SENDING"}
          type="submit"
          class="w-full md:w-auto bg-black text-white px-16 py-6 text-xs font-black uppercase tracking-widest hover:bg-blue-600 disabled:bg-gray-400 transition-all duration-300"
        >
          {status === "SENDING" ? "PROCESSING..." : "Submit Inquiry"} <i class="fas fa-paper-plane ml-2"></i>
        </button>
        {status === "ERROR" && <p class="text-red-600 font-bold text-[10px] mt-4 uppercase">System Error. Please try again.</p>}
      </div>
    </form>
  );
}