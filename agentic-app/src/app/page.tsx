export default function Home() {
  const roadmap = [
    {
      title: "1. Curate contextual signals",
      detail:
        "Clean LDOS-CoMoDa, encode each interaction with explicit context facets (time, social, mood, seasonal) and align meta-data into a consistent ontology.",
    },
    {
      title: "2. Model habits compositionally",
      detail:
        "Factorize each user's behavior into reusable skills: detect recurring action-context pairs via sequence mining, then express Habits = Context × (Repetition + Positive Reinforcement).",
    },
    {
      title: "3. Build neuro-symbolic bridge",
      detail:
        "Bind symbolic habit rules with neural embeddings: use a graph-based knowledge layer for contexts and a transformer encoder for sequential signals, connected through differentiable logic gating.",
    },
    {
      title: "4. Train for transfer",
      detail:
        "Meta-train on source contexts, fine-tune lightweight adapters on target contexts while freezing the habit rule layer to enforce generalization.",
    },
    {
      title: "5. Evaluate and iterate",
      detail:
        "Report offline metrics (HR@k, NDCG@k, coverage) plus compositional stress-tests where context facets are recombined; validate runtime ablations on the symbolic bridge.",
    },
  ];

  const pipeline = [
    {
      stage: "Context fusion",
      focus: "Embed raw context values (e.g., location, weather, companion) using heterogeneous encoders; normalize into a shared latent space.",
      tooling: "Tabular encoders, contrastive learning against ontology nodes.",
    },
    {
      stage: "Habit extractor",
      focus: "Mine frequent context → action motifs and score their reinforcement via reward shaping from user feedback.",
      tooling: "Sequential pattern mining, Bayesian habit strength updates.",
    },
    {
      stage: "Neuro-symbolic core",
      focus: "Combine neural preference encoder with differentiable logic program that enforces habit rules during recommendation scoring.",
      tooling: "Neural logic machines, GNN message passing over habit graph.",
    },
    {
      stage: "Transfer adaptor",
      focus: "Leverage context embeddings to map unseen contexts onto known habits via similarity and few-shot adapters.",
      tooling: "Prototype networks, low-rank adapters on transformer layers.",
    },
    {
      stage: "Evaluation harness",
      focus: "Construct temporal splits, simulate counterfactual contexts, and benchmark under compositional shifts.",
      tooling: "Time-aware cross-validation, context remix stress suite.",
    },
  ];

  const habitEquation = [
    {
      label: "Context",
      explanation:
        "Explicit factors (environment, social, affective) plus inferred latent states (intent, routine stage). Encoded as nodes in a typed knowledge graph.",
    },
    {
      label: "Behaviors",
      explanation:
        "Action primitives (movie genre choice, rating pattern) represented with transformer embeddings anchored to content metadata.",
    },
    {
      label: "Repetition",
      explanation:
        "Frequency and recency weighting using exponential decay to capture how strongly the behavior is entrenched.",
    },
    {
      label: "Positive Reinforcement",
      explanation:
        "Reward signal derived from explicit ratings and implicit satisfaction proxies (completion, dwell-time). Drives habit strength updates.",
    },
  ];

  const experimentIdeas = [
    "Hold out an entire context facet (e.g., weather) to test zero-shot recomposition while keeping other signals intact.",
    "Swap social settings between user segments to evaluate whether habit rules transfer with minimal fine-tuning.",
    "Ablate the symbolic layer and report the drop in compositional transfer metrics to isolate the neuro-symbolic gain.",
    "Run counterfactual simulations by flipping reinforcement signals to stress-test habit stability.",
  ];

  const quickWins = [
    "Bootstrap with a two-tower baseline (context tower × content tower) to quantify uplift from the neuro-symbolic module.",
    "Use a lightweight ontology (JSON-LD or RDF) to structure context facets before migrating to a full graph database.",
    "Leverage Hugging Face Transformers for the sequential encoder and integrate logic through libraries like PyEEL or DeepProbLog.",
    "Automate evaluation notebooks in Jupyter with Papermill to rerun stress suites after each iteration.",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
          <span className="w-fit rounded-full border border-emerald-400/60 bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-emerald-200">
            Compositional Habits Playbook
          </span>
          <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Neuro-symbolic blueprint for contextual awareness recommenders on
            LDOS-CoMoDa.
          </h1>
          <p className="max-w-3xl text-lg text-slate-200 sm:text-xl">
            Start with a lean pipeline that turns the habit equation{" "}
            <span className="font-semibold text-emerald-300">
              Habits = Context × (Repetition + Positive Reinforcement)
            </span>{" "}
            into functional modules, enforce compositional generalization, and
            measure transfer across contexts with minimal overhead.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-5">
          {roadmap.map((item) => (
            <article
              key={item.title}
              className="col-span-1 flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-6"
            >
              <h2 className="text-base font-semibold text-emerald-200">
                {item.title}
              </h2>
              <p className="text-sm text-slate-200/90">{item.detail}</p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
          <div className="flex flex-col gap-3 pb-6">
            <h2 className="text-2xl font-semibold text-white">
              Modular pipeline checklist
            </h2>
            <p className="text-sm text-slate-300">
              Each stage can be implemented independently and connected via
              typed interfaces, keeping the system debuggable while supporting
              symbolic constraints.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-5">
            {pipeline.map((block) => (
              <div
                key={block.stage}
                className="col-span-1 flex h-full flex-col gap-3 rounded-2xl border border-slate-700/80 bg-slate-950/60 p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
                  {block.stage}
                </h3>
                <p className="text-sm text-slate-200/90">{block.focus}</p>
                <p className="text-xs text-slate-400">
                  <span className="font-semibold text-slate-200/80">
                    Tooling:
                  </span>{" "}
                  {block.tooling}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-slate-900/70 p-8">
            <h2 className="text-2xl font-semibold text-white">
              Habit equation unpacked
            </h2>
            <p className="text-sm text-slate-300">
              Treat the equation as an ontology: every component is a first-class
              object that can be reasoned about, updated, and recombined across
              contexts.
            </p>
            <ul className="flex flex-col gap-4">
              {habitEquation.map((item) => (
                <li
                  key={item.label}
                  className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-5"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm text-slate-200/90">
                    {item.explanation}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-5 rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-8 text-emerald-50">
            <h2 className="text-xl font-semibold">
              How the neuro-symbolic bridge enforces compositionality
            </h2>
            <ul className="flex flex-col gap-4 text-sm text-emerald-50/90">
              <li className="rounded-2xl border border-emerald-400/40 bg-slate-950/40 p-4">
                <span className="font-semibold text-emerald-200">
                  Differentiable habit graph:
                </span>{" "}
                maintain a graph where nodes are context primitives and habit
                skills; update edge strengths with reinforcement gradients to
                keep symbolic structure aligned with neural updates.
              </li>
              <li className="rounded-2xl border border-emerald-400/40 bg-slate-950/40 p-4">
                <span className="font-semibold text-emerald-200">
                  Logic-aware scoring:
                </span>{" "}
                blend neural preference scores with soft logic constraints
                (Łukasiewicz t-norm) so recommendations respect habit rules while
                allowing graded violations.
              </li>
              <li className="rounded-2xl border border-emerald-400/40 bg-slate-950/40 p-4">
                <span className="font-semibold text-emerald-200">
                  Transfer adapters:
                </span>{" "}
                when a new context appears, map it to nearest graph neighborhood,
                warm-start neural embeddings, and only fine-tune adapter layers
                to preserve previously learned compositions.
              </li>
            </ul>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-8">
            <h2 className="text-2xl font-semibold text-white">
              Stress-test experiments
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-slate-200/90">
              {experimentIdeas.map((idea) => (
                <li
                  key={idea}
                  className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4"
                >
                  {idea}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-8">
            <h2 className="text-2xl font-semibold text-white">Quick wins</h2>
            <ul className="flex flex-col gap-3 text-sm text-slate-200/90">
              {quickWins.map((tip) => (
                <li
                  key={tip}
                  className="rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4"
                >
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-900">
          <h2 className="text-2xl font-semibold text-slate-950">
            Minimal tech stack suggestion
          </h2>
          <div className="mt-4 grid gap-4 text-sm text-slate-800 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                Data & symbols
              </h3>
              <p className="mt-2">
                Pandas or Polars for preprocessing, Neo4j or RDFLib for the habit
                knowledge graph, wrapped in a slim FastAPI service exposing
                habit rules.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                Neural backbone
              </h3>
              <p className="mt-2">
                Transformer encoder (PyTorch + PyTorch Lightning) with adapters,
                huggingface datasets for LDOS-CoMoDa splits, and DeepProbLog or
                Logic Tensor Networks for differentiable logic.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
                Ops & evaluation
              </h3>
              <p className="mt-2">
                MLflow for experiment tracking, Papermill-driven reports,
                EvidentlyAI dashboards for drift, and Prefect to orchestrate the
                end-to-end compositional stress bench.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
