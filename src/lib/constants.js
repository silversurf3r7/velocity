export const MODELS = [
  { id: 'v35s', name: 'Velocity 3.5 Sonnet', desc: 'Our most intelligent model' },
  { id: 'v35h', name: 'Velocity 3.5 Haiku',  desc: 'Fast and compact' },
  { id: 'v3o',  name: 'Velocity 3 Opus',     desc: 'Most capable for complex tasks' },
];

export const SAMPLE_CONVOS = [
  {
    id: 'c1',
    title: 'What is quantum computing?',
    ts: Date.now() - 25 * 60 * 1000,
    messages: [
      { id: 'u1', role: 'user', content: 'What is quantum computing and how does it differ from classical computing?' },
      { id: 'a1', role: 'assistant', content: 'Quantum computing is a fundamentally different approach to computation that harnesses quantum mechanical phenomena like **superposition** and **entanglement** to process information in parallel.\n\n**Classical computers** store data as bits — either 0 or 1. **Quantum computers** use qubits, which can exist in a superposition of both states simultaneously until measured, enabling exponential parallelism for certain problems.\n\nKey application areas:\n\n- **Cryptography** — factoring large numbers (Shor\'s algorithm)\n- **Optimization** — logistics, drug discovery, financial modeling\n- **Simulation** — accurately modeling molecular interactions\n\nThe core challenge is *decoherence*: qubits are extremely fragile, and any environmental interaction collapses their quantum state. Stable error correction at scale is the central open engineering problem.' },
      { id: 'u2', role: 'user', content: 'Which companies are making the most progress?' },
      { id: 'a2', role: 'assistant', content: '**IBM** is the most accessible entry point — their IBM Quantum platform offers cloud access to real hardware, now with 1,000+ qubit processors. They publish a yearly roadmap and lead in research accessibility.\n\n**Google** achieved their "quantum supremacy" milestone in 2019 with Sycamore. Their 2023 Willow chip demonstrated error correction that actually *improves* as qubits scale — a meaningful milestone.\n\n**IonQ** and **Quantinuum** focus on trapped-ion technology, offering higher qubit fidelity (though fewer total qubits) than superconducting approaches.\n\n**Microsoft** is pursuing topological qubits — a fundamentally different architecture that could be more stable, but it remains further from commercialization.\n\nFor applied use cases today, IBM and IonQ are the most practical entry points.' },
    ],
  },
  {
    id: 'c2',
    title: 'Poem about the ocean at dawn',
    ts: Date.now() - 3 * 60 * 60 * 1000,
    messages: [
      { id: 'u3', role: 'user', content: 'Write me a short poem about the ocean at dawn.' },
      { id: 'a3', role: 'assistant', content: '**First Light on Water**\n\nBefore the sun commits to rising,\nthe sea holds its breath —\ngray silk trembling at the hem\nof something not yet born.\n\nA cormorant cuts the mist\nwith absolute conviction,\nleaving nothing behind\nbut a small wound of water.\n\nThen color comes.\nNot slowly, not all at once,\nbut the way a word arrives\nwhen you\'d stopped looking for it.\n\nThe ocean doesn\'t wonder\nwhat it is at dawn.\nIt simply becomes\nwhat it always was.' },
    ],
  },
  {
    id: 'c3',
    title: 'React useEffect patterns',
    ts: Date.now() - 48 * 60 * 60 * 1000,
    messages: [
      { id: 'u4', role: 'user', content: 'What are the most important useEffect patterns I should know in React?' },
      { id: 'a4', role: 'assistant', content: 'The four patterns that matter most:\n\n**1. Mount once (empty deps)**\n```\nuseEffect(() => {\n  fetchData();\n}, []); // Runs on mount only\n```\n\n**2. React to specific deps**\n```\nuseEffect(() => {\n  document.title = `${count} messages`;\n}, [count]); // Runs when count changes\n```\n\n**3. Cleanup on unmount**\n```\nuseEffect(() => {\n  const sub = socket.subscribe(channel);\n  return () => sub.unsubscribe();\n}, [channel]);\n```\n\n**4. Safe async effects**\n```\nuseEffect(() => {\n  let cancelled = false;\n  async function load() {\n    const data = await fetchUser(id);\n    if (!cancelled) setUser(data);\n  }\n  load();\n  return () => { cancelled = true; };\n}, [id]);\n```\n\nThe most common mistake is skipping cleanup — it causes memory leaks and stale state. Always return a cleanup function when subscribing to anything.' },
    ],
  },
];
