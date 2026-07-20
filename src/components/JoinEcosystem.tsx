import React, { useState } from 'react';

interface FormData { name: string; location: string; enroll: string; }

function FormCard({ title }: { title: string }) {
  const [form, setForm] = useState<FormData>({ name: '', location: '', enroll: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div className="border border-zinc-700 rounded-xl p-6 bg-[#1A1919]">
      <h3 className="font-orbitron text-white text-sm font-bold tracking-wider mb-5">{title}</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text" placeholder="Name"
          value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
          className="w-full bg-[#222] border border-zinc-600 rounded px-4 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-zinc-400 transition"
        />
        <input
          type="text" placeholder="Location"
          value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
          className="w-full bg-[#222] border border-zinc-600 rounded px-4 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-zinc-400 transition"
        />
        <input
          type="text" placeholder="Enroll"
          value={form.enroll} onChange={e => setForm({ ...form, enroll: e.target.value })}
          className="w-full bg-[#222] border border-zinc-600 rounded px-4 py-2.5 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-zinc-400 transition"
        />
        <button
          type="submit"
          className={`w-full font-bold text-sm py-2.5 rounded transition mt-2 ${submitted ? 'bg-green-600 text-white' : 'bg-[#FF4C4C] text-white hover:bg-[#cc3c3c]'}`}
        >
          {submitted ? '✓ SUBMITTED' : 'SIGN UP'}
        </button>
      </form>
    </div>
  );
}

export default function JoinEcosystem() {
  return (
    <section className="py-16 px-12 bg-black">
      <h2 className="font-orbitron text-white text-2xl font-bold tracking-wider mb-8">JOIN THE ECOSYSTEM</h2>
      <div className="grid grid-cols-3 gap-6">
        <FormCard title="BECOME IN JUDGE" />
        <FormCard title="VOLUNTEER" />
        <FormCard title="COMMUNITY MEMBER" />
      </div>
    </section>
  );
}
