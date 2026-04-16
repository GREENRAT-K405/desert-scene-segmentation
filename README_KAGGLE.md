<div align="center">

# ☁️ Enfinity Cloud Protocol
**Distributed Tensor Training via Kaggle Acceleration**

[![Hardware: Tesla T4](https://img.shields.io/badge/Hardware-Tesla%20T4-green?style=for-the-badge&logo=nvidia)](#)
[![VRAM: 16GB](https://img.shields.io/badge/VRAM-16GB-blue?style=for-the-badge&logo=polestar)](#)
[![Estimated Latency: 1.5h](https://img.shields.io/badge/Training-1.5%20Hours-orange?style=for-the-badge&logo=speedtest)](#)

*Instructions for offloading Enfinity ML training pipelines to free, high-tier public cloud clusters.*

</div>

---

## ⚡ **Target Architecture**

By executing the Enfinity architecture inside Kaggle's remote kernel, we actively bypass local hardware bottlenecks.
- **Compute Unit:** Tesla T4 GPU (16 GB dedicated VRAM).
- **Target Backend:** SegFormer B2 (`nvidia/mit-b2`).
- **Data Throughput:** Full 50-epoch mission simulation in just 1–2 hours (vs. 10+ hours on consumer CPUs).

---

## 🛠️ **Step 1: Establishing the Data Uplink**

Your raw sensor telemetry must be uploaded to Kaggle as a unified Dataset.

### 1a. Validate Node Layout
Your local environment should structurally mirror the following parameters:
```bash
enfinity-offroad-dataset/
├── train/
│   ├── Color_Images/      # Satellite / Drone visuals
│   └── Segmentation/      # Ground-truth semantic masks
├── val/
│   ├── Color_Images/
│   └── Segmentation/
└── testImages/
    └── Color_Images/
```

### 1b. Cloud Injection
1. Navigate to **Kaggle.com > Datasets > New Dataset**.
2. **Designate Identifier:** `enfinity-offroad-segmentation`
3. Drag and drop your validated repository into the transfer bay.
4. Execute **Create** to compile the dataset into the cluster.

---

## 💻 **Step 2: Core Payload Transfer [Enfinity_Core]**

1. Compile your localized `enfinity_core/` array into a standard ZIP archive: `enfinity_core.zip`.
2. Return to **Kaggle.com > Datasets > New Dataset**.
3. **Designate Identifier:** `desert-seg-code` (This ensures the kernel hooks trigger correctly).
4. Upload `enfinity_core.zip` and initialize.

---

## 🚀 **Step 3: Kernel Ignition**

1. Access **Kaggle.com > Code > New Notebook**.
2. Configure your operational parameters:
   - **Accelerator Target:** `GPU T4 x2` or `GPU P100`.
   - **Internet Access:** `ON` (Required for Hugging Face transformer binaries).

3. Attach your data payloads via the Data interface on the right:
   - Attach `enfinity-offroad-segmentation`.
   - Attach `desert-seg-code`.

---

## 📡 **Step 4: Execution Sequence**

1. Extract the `kaggle_notebook.py` operations script from your local machine.
2. Inject the code into the active cell of the new cloud notebook.
3. Trigger **Run All**.

The Enfinity subsystem will output its status live to standard output:
```text
[SYSTEM] Executing cluster probe...
GPU Target Achieved: Tesla T4
Model Backend Mode : segformer_b2
Image Batch Buffer : 512px
Epoch Ceiling      : 50

[ENGAGE] Bootstrapping Training Matrix
Epoch 01/50 | Loss: 1.23 | Val Loss: 1.18 | mIoU: 0.2341
...
[COMPLETE] Training operations terminated.
Output packaged: /kaggle/working/desert_seg_results.zip
```

---

## 📥 **Step 5: Telemetry Retrieval & Deployment**

Upon completion, navigate to the **Output** tab to download the payload.
1. Extract `desert_seg_results.zip`.
2. Migrate `checkpoints/best_model.pth` back to your local command center at:
   ```bash
   enfinity_core/runs/checkpoints/best_model.pth
   ```
3. Boot up the local Enfinity validation engine to confirm integration:
   ```bash
   python enfinity_core/evaluation/evaluate.py
   ```

---

> [!WARNING]  
> **Resource Boundaries**  
> Kaggle restricts unmetered GPU consumption to **30 hours per week**. A typical 50-epoch run requires approx. 2 hours. Monitor your weekly allocation.
