"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Answer { id: string; body: string; author: string; createdAt: string; }
interface Question { id: string; title: string; body: string; author: string; collegeId?: string; createdAt: string; answers: Answer[]; }

export default function QAPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", body: "" });
  const [answerForms, setAnswerForms] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    fetch("/api/questions").then(r => r.json()).then(d => { setQuestions(d.questions || []); setLoading(false); });
    fetch("/api/auth/me").then(r => r.json()).then(d => { if (d.user) setUser(d.user); });
  }, []);

  const submitQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await fetch("/api/questions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.status === 401) { router.push("/login"); return; }
    const newQ = await res.json();
    setQuestions(prev => [newQ, ...prev]);
    setForm({ title: "", body: "" });
    setShowForm(false);
    setSubmitting(false);
  };

  const submitAnswer = async (questionId: string) => {
    const body = answerForms[questionId];
    if (!body?.trim()) return;
    const res = await fetch("/api/questions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: "answer", body, questionId }) });
    if (res.status === 401) { router.push("/login"); return; }
    // Optimistic update
    setQuestions(prev => prev.map(q => q.id === questionId ? { ...q, answers: [...q.answers, { id: Date.now().toString(), body, author: user?.name || "You", createdAt: new Date().toISOString() }] } : q));
    setAnswerForms(prev => ({ ...prev, [questionId]: "" }));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Community Q&amp;A</h1>
          <p className="text-gray-500 text-sm mt-1">Ask questions, get answers from students and alumni</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
          + Ask Question
        </button>
      </div>

      {/* Ask question form */}
      {showForm && (
        <form onSubmit={submitQuestion} className="bg-white rounded-2xl border border-blue-200 p-5 mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Ask a Question</h3>
          <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Question title (e.g. What is the hostel fee at IIT Bombay?)" required className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <textarea value={form.body} onChange={e => setForm(p => ({ ...p, body: e.target.value }))} placeholder="Add more details to your question..." required rows={3} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none" />
          <div className="flex gap-2 justify-end">
            <button type="button" onClick={() => setShowForm(false)} className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2">Cancel</button>
            <button type="submit" disabled={submitting} className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors">
              {submitting ? "Posting..." : "Post Question"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="bg-white rounded-2xl border border-gray-100 h-24 animate-pulse" />)}</div>
      ) : questions.length === 0 ? (
        <div className="text-center py-20 text-gray-400"><div className="text-5xl mb-3">💬</div><p>No questions yet. Be the first to ask!</p></div>
      ) : (
        <div className="space-y-4">
          {questions.map(q => (
            <div key={q.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 leading-snug cursor-pointer hover:text-blue-600 transition-colors" onClick={() => setExpanded(expanded === q.id ? null : q.id)}>{q.title}</h3>
                    <p className="text-gray-500 text-sm mt-1 line-clamp-2">{q.body}</p>
                  </div>
                  <span className="shrink-0 bg-gray-100 text-gray-500 text-xs px-2.5 py-1 rounded-full font-medium">{q.answers.length} ans</span>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">{q.author[0]}</div>
                  <span className="text-gray-400 text-xs">{q.author} • {new Date(q.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                  <button onClick={() => setExpanded(expanded === q.id ? null : q.id)} className="text-blue-600 text-xs font-medium hover:underline ml-auto">
                    {expanded === q.id ? "Hide" : "View"} answers →
                  </button>
                </div>
              </div>

              {expanded === q.id && (
                <div className="border-t border-gray-100 bg-gray-50/50 px-5 py-4 space-y-3">
                  {q.answers.length === 0 && <p className="text-gray-400 text-sm">No answers yet. Be the first to answer!</p>}
                  {q.answers.map(a => (
                    <div key={a.id} className="bg-white rounded-xl border border-gray-100 p-3.5">
                      <p className="text-gray-700 text-sm leading-relaxed">{a.body}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-5 h-5 rounded-full bg-green-100 text-green-700 font-bold text-xs flex items-center justify-center">{a.author[0]}</div>
                        <span className="text-gray-400 text-xs">{a.author}</span>
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2 pt-1">
                    <input value={answerForms[q.id] || ""} onChange={e => setAnswerForms(p => ({ ...p, [q.id]: e.target.value }))} placeholder="Write an answer..." className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" onKeyDown={e => { if (e.key === "Enter") submitAnswer(q.id); }} />
                    <button onClick={() => submitAnswer(q.id)} className="bg-blue-600 text-white text-sm px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors font-medium">Post</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
