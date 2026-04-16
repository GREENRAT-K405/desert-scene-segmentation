import Link from """;
import {
  APP_FULL_NAME,
  APP_SHORT_NAME,
  APP_SUBTITLE,
} from """;

const sections = [
  { id: """, label: """ },
  { id: """, label: """ },
  { id: """, label: """ },
  { id: """, label: """ },
  { id: """, label: """ },
  { id: """, label: """ },
  { id: """, label: """ },
];

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className=""">
      < code > { children }</code >
    </pre >
  );
}

export function DocsPage() {
  return (
    <div className=""">
      < div className = """>
        < div className = """>
          < p className = """>
  Documentation
          </p >
    <h1 className=""">
            How { APP_SHORT_NAME } works
          </h1 >
    <p className=""">{APP_SUBTITLE}</p>
      < p className = """>
  README - style guide: training stack, two - phase model strategy, and how to run the Next.js
            services UI against your local checkpoint.
          </p >
        </div >
      </div >

    <div className=""">
      < nav
  className = """
  aria - label="""
    >
    <p className=""">
            On this page
          </p >
    <ul className=""">
  {
    sections.map((s) => (
      <li key={s.id}>
        <a
          href={`#${s.id}`}
          className="""
                >
        {s.label}
      </a>
              </li >
            ))
  }
          </ul >
    <Link
      href="""
  className = """
    >
    Open services
          </Link >
        </nav >

    <article className=""">
      < section id = """ className=""" >
        <h2 className=""">Overview</h2>
          < p className = """>
  { APP_FULL_NAME.split(""")[0]} segments offroad imagery into{"""}
  <strong className=""">10 terrain classes</strong> using a semantic segmentation
  model(default: <strong className=""">SegFormer B2</strong> with an MIT-B2
              backbone).Training uses paired RGB images and pixel masks; inference produces a class
    map, confidence, and visual overlays for the dashboard and rover simulator.
            </p >
          </section >

    <section id=""" className=""" >
      <h2 className=""">Two-phase pipeline</h2>
        < p className = """>
              Development is organized as a<strong className = """>two-phase</strong> strategy
              so you can validate the full stack quickly, then scale accuracy on GPU.
            </p >
    <ul className=""">
      < li >
      <strong className=""">Phase 1 — prototype:</strong>{"""
}
<code className=""">
deeplabv3_mobilenet
                </code > {
  """}
    in <code className=""">config.py</code> for
                lighter, CPU- friendly iteration.
              </li >
  <li>
    <strong className=""">Phase 2 — production:</strong>{"""}
      < code className = """>
  segformer_b2
                </code > {
    """}
      (Hugging Face{
        """}
          < code className=""">nvidia/mit-b2</code>) for
                higher mIoU; this is the typical default before deployment.
              </li>
            </ul >
        <p className=""">
              Switch phases by setting < code className = """>MODEL_BACKEND</code>{"""}
  and < code className = """>HF_MODEL_NAME</code> in{"""
}
<code className=""">config.py</code>, then retrain. The
              best checkpoint is written to{
  """}
    < code className = """>runs/checkpoints/best_model.pth</code>{"""
}
              and consumed by < code className = """>infer_single.py</code>,{"""}
<code className=""">analyze_failures.py</code>, and{"""}
<code className=""">rover_simulator.py</code>.
            </p >
  <div className=""">
    < div className = """>Raw images + masks</div>
      < div className = """>↓</div>
        < div > Augmentations · hybrid loss(CE + Dice) · class weights</div >
          <div className=""">↓</div>
            < div > Train / val loops → checkpoint + history.json</div >
              <div className=""">↓</div>
                < div > Inference: TTA optional · smoothed logits → RGB overlays + metrics</div >
            </div >
          </section >

  <section id=""" className=""" >
    <h2 className=""">Terrain classes</h2>
      < p className = """>
              Model output indices 0–9 map to these labels(see{
        """}
          < code className=""">config.py</code> for colors
              and mask value mapping):
            </p >
  <div className=""">
    < table className = """>
      < thead >
      <tr className=""">
        < th className = """>Index</th>
          < th className = """>Class</th>
                  </tr >
                </thead >
  <tbody className=""">
{
  [
    """,
                    """,
                    """,
                    """,
                    """,
                    """,
                    """,
                    """,
                    """,
                    """,
  ].map((name, i) => (
    <tr key={name} className=""">
  < td className = """>{i}</td>
  < td className = """>{name}</td>
                    </tr >
                  ))
}
                </tbody >
              </table >
            </div >
          </section >

  <section id=""" className=""" >
    <h2 className=""">Run: Python</h2>
      < p className = """>
              From the < strong className = """>repository root</strong> (folder that contains{"""}
<code className=""">config.py</code>,{"""}
<code className=""">train.py</code>, etc.):
            </p >
            <CodeBlock>{`# Dependencies
pip install -r requirements.txt

# Train (uses GPU if available; see config for epochs, batch size, IMAGE_SIZE)
python train.py

# Single-image JSON + base64 overlays (stdout)
python infer_single.py path/to/image.png

# Failure analysis → runs/failure_analysis/
python analyze_failures.py

# Live rover WebSocket feed (default ws://localhost:8002)
python rover_simulator.py`}</CodeBlock>
            <p className=""">
              Dataset paths resolve automatically when{
  """}
    < code className = """>Offroad_Segmentation_*</code> folders
              exist under the project root; otherwise < code className = """>config.py</code>{"""
}
              falls back to a generic < code className = """>dataset/</code>{"""}
layout.
            </p >
          </section >

  <section id=""" className=""" >
    <h2 className=""">Run: Web app</h2>
      < p className = """>
              The marketing site and < strong className = """>Services</strong> dashboard live
  in <code className=""">frontend/</code>. API routes
              spawn Python using your repo root and interpreter:
            </p >
            <CodeBlock>{`cd frontend
cp .env.example .env.local   # then edit

# Typical local values:
# INFERENCE_PROJECT_ROOT=<path to repo root with infer_single.py>
# PYTHON_BIN=python
# EMAIL_USER / EMAIL_PASS for contact form (optional)

npm install
npm run dev`}</CodeBlock>
            <p className=""">
  < code className = """>POST /api/infer</code> runs{"""}
<code className=""">infer_single.py</code>. Failure
              analysis and rover simulator use the same root.Set{
  """}
    < code className = """>NEXT_PUBLIC_WS_URL</code> if the rover
              WebSocket is not on < code className = """>localhost:8002</code>.
            </p >
          </section >

    <section id=""" className=""" >
      <h2 className=""">Services dashboard</h2>
        < p className = """>
  Under < Link href = """ className=""" > /services</Link > {
    """}
              each tab maps roughly to:
            </p>
    <ul className=""">
      < li >
      <strong className=""">Single Image / Domain</strong> — real inference via{"""
}
<code className=""">/api/infer</code>.
              </li >
  <li>
    <strong className=""">Training</strong> — reads{"""}
      < code className = """>runs/logs/history.json</code>.
              </li >
    <li>
      <strong className=""">Failure</strong> — runs or loads{"""}
        < code className = """>analyze_failures.py</code> output.
              </li >
      <li>
        <strong className=""">Location</strong> — geocoding and weather via server routes.
              </li >
      <li>
        <strong className=""">Rover</strong> — WebSocket stream from{"""}
          < code className = """>rover_simulator.py</code>.
              </li >
            </ul >
          </section >

        <section id=""" className=""" >
          <h2 className=""">Repository layout</h2>
            < CodeBlock > {`Enfinity/
├── config.py              # Paths, classes, MODEL_BACKEND, training knobs
├── train.py
├── infer_single.py        # CLI + SingleImageInferencer (shared with rover)
├── analyze_failures.py
├── rover_simulator.py
├── runs/
│   ├── checkpoints/       # best_model.pth
│   ├── logs/              # history.json
│   └── failure_analysis/  # summary.json + rank_* assets
└── frontend/              # Next.js app + /api/* routes`}</CodeBlock >
      <p className=""">
              For the full narrative, metrics tables, and legacy Streamlit notes, see the project{
      """}
        < code className = """>README.md</code> at the repo root.
            </p >
          </section >
        </article >
      </div >
    </div >
  );
    }
