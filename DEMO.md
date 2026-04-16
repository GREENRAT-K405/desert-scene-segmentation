<div align="center">

# 🏔️ Enfinity: Offroad Intelligence System
**Powering Infinite Possibilities in Autonomous Navigation**

[![Status: Production](https://img.shields.io/badge/Status-Production-success?style=for-the-badge&logo=rocket)](#)
[![Model: SegFormer B2](https://img.shields.io/badge/Model-SegFormer%20B2-blue?style=for-the-badge&logo=openai)](#)
[![Latency: <100ms](https://img.shields.io/badge/Latency-%3C100ms-orange?style=for-the-badge&logo=speedtest)](#)
[![Integration: ROS2 Compatible](https://img.shields.io/badge/Integration-ROS2-purple?style=for-the-badge&logo=ros)](#)

</div>

---

## 🎯 **Project Identity**

**Enfinity** is a cutting-edge **Live Offroad Intelligence System** designed to transform raw synthetic and physical terrain data into high-fidelity autonomous navigation commands. 

Built around a high-performance **SegFormer B2** semantic segmentation backend, it operates in real-time to analyze terrain traversability across brutal desert and offroad environments.

---

## 🏗️ **System Overview Architecture**

```mermaid
graph TD
    A[Rover Sensors / FalconSim] -->|Raw Image Feed| B[Enfinity AI Brain]
    B -->|Tensor Processing| C{SegFormer B2 Model}
    C --> D[Semantic Masks]
    C --> E[Confidence Maps]
    
    D --> F[Navigation Engine]
    E --> F
    
    F -->|Telemetry & Traversability| G[Mission Dashboard UI]
    F -->|ROS2 Cmd Vel| H[Autonomous Rover Actuators]
    
    classDef ai fill:#2563eb,stroke:#fff,stroke-width:2px,color:#fff;
    classDef sensors fill:#10b981,stroke:#fff,stroke-width:2px,color:#fff;
    classDef ui fill:#8b5cf6,stroke:#fff,stroke-width:2px,color:#fff;
    
    class B,C ai;
    class A,H sensors;
    class G ui;
```

---

## 🚀 **Mission Objective**

Our primary challenge is to bridge the **Sim-to-Real** gap. We train robust semantic segmentation models using photorealistic synthetic environments from **Duality AI's Falcon platform**, and deploy them for live telemetry on unmapped physical frontiers.

### 📦 Key Deliverables
*   **Production Checkpoints:** Fully trained SegFormer B2 weights optimized for edge devices.
*   **Mission Control UI:** An interactive Next.js + Streamlit intelligence dashboard.
*   **Intelligence Pipeline:** Complete tracking of training loss, M-IoU scores, and live failure intelligence through our integrated Weights & Biases telemetry.

---

## 🛠️ **Deployment Guide**

### Step 1: System Ignition
Launch the core architecture using our unified launcher:
```bash
./start_rover_system.bat
```
*This command natively bootstraps the Flask Inference API, initializes the Weights & Biases tracking hooks, and readies the Streamlit UI.*

### Step 2: Live Monitoring & Analytics
Access the **Mission Dashboard** via your local host. Navigate to the **Live Rover Feed** to observe:
- **`Visual Overlays`**: Real-time terrain classifications (e.g. Rocks, Sand, Trees).
- **`Traversability Index`**: Autonomous trajectory commands updating at >30 FPS.
- **`Risk Hazards`**: AI-driven highlighting of unstable regions or collision risks.

### Step 3: Simulation & Integration
- **FalconSim Bridge:** Connect directly to Duality's high-fidelity environments.
- **ROS2 Mode:** Enable native ROS2 (Humble/Foxy) topics for hardware-in-the-loop testing.

---

## 🧠 **Failure Intelligence & Active Learning**

Enfinity employs continuous active learning:
1.  **Anomaly Detection:** The system flags edge cases where model confidence drops below 80%.
2.  **Uncertainty Heatmaps:** Visualizes regions of high spatial confusion.
3.  **Iterative Refinement:** Difficult frames are pushed to the data engine for rapid retraining.

> *"Enfinity doesn't just process pixels; we build the foundational intelligence for autonomous exploration. From high-fidelity simulation to real-time mission telemetry, our stack is designed for infinite possibilities."*
