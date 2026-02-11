# Multi-Objective Bike Frame Optimization Platform

## 🎓 Academic Research Project
**Multi-Objective Optimisation of High-Performance Bicycle Frames Using Machine Learning**

---

## 📋 Project Overview

This platform integrates:
1. **Experimental data** from instrumented test rigs
2. **Finite Element Analysis** (FEA) for structural simulation
3. **Machine Learning** surrogate models for fast prediction
4. **Multi-objective optimization** (NSGA-II/III) for design exploration
5. **Web-based visualization** for results and control

---

## 🎯 Learning Objectives Addressed

### ✅ Experimental Skills
- Data acquisition from sensors
- Load measurement and validation
- Integration with computational models

### ✅ Computational Modelling
- Automated FEA workflows
- Material models and boundary conditions
- Model validation against experimental data
- Structural analysis under various loading

### ✅ Machine Learning & Optimization
- ML surrogate models (Gaussian Process, Random Forest, Neural Networks)
- NSGA-II/III multi-objective optimization
- Pareto front analysis
- Trade-off visualization

### ✅ Engineering Judgement
- Design space exploration
- Constraint management
- Uncertainty quantification
- Results validation

### ✅ Project Management
- Modular system architecture
- Version control and documentation
- Team coordination tools
- Progress tracking

---

## 🏗️ System Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    WEB INTERFACE                         │
│  • 3D Visualization (Three.js)                          │
│  • Parameter Controls                                   │
│  • Optimization Dashboard                               │
│  • Pareto Front Explorer                                │
│  • Results Comparison                                   │
└─────────────────┬────────────────────────────────────────┘
                  │ REST API / WebSocket
┌─────────────────▼────────────────────────────────────────┐
│              PYTHON BACKEND (FastAPI)                    │
│  ┌────────────┬────────────┬────────────┬─────────────┐ │
│  │   FEA      │     ML     │Optimization│    Data     │ │
│  │ Interface  │  Surrogate │   Engine   │   Manager   │ │
│  │ (ANSYS)    │  (Sklearn) │  (NSGA-II) │(PostgreSQL) │ │
│  └────────────┴────────────┴────────────┴─────────────┘ │
└──────────────────────────────────────────────────────────┘
```

---

## 📂 Current Status

### ✅ Completed
- [x] Web interface foundation (HTML/CSS/JS)
- [x] 3D viewer with Three.js
- [x] Project architecture design
- [x] Directory structure
- [x] Documentation templates

### ⏳ Waiting For Your Data
- [ ] Fusion 360 CAD model
- [ ] Design parameters list
- [ ] Material properties
- [ ] FEA software access/setup
- [ ] Load cases definition
- [ ] Optimization objectives

### 📝 To Be Built (Once Data Provided)
- [ ] Python backend (FastAPI)
- [ ] FEA automation (ANSYS/Abaqus interface)
- [ ] ML surrogate model training
- [ ] NSGA-II optimization engine
- [ ] Database integration (PostgreSQL)
- [ ] Real-time WebSocket updates
- [ ] Pareto front visualization
- [ ] Results export tools

---

## 📁 Project Structure

```
Bicycleproject_website/
│
├── frontend/                     # Web interface
│   ├── index.html               # Original 2D interface
│   ├── viewer3d.html            # 3D optimization interface
│   ├── styles.css
│   └── script.js
│
├── backend/                      # Python backend (to be built)
│   ├── api/                     # FastAPI routes
│   ├── experimental/            # Data ingestion
│   ├── fea/                     # FEA automation
│   ├── ml/                      # Machine learning
│   ├── optimization/            # NSGA-II engine
│   └── database/                # Data models
│
├── models/                       # 3D geometry
│   ├── cad/                     # ← PUT YOUR FUSION FILE HERE
│   ├── fea/                     # FEA models
│   ├── 3d/                      # Web-ready models
│   ├── bike_parameters.json     # ← FILL THIS OUT
│   ├── material_properties.json # ← FILL THIS OUT
│   └── fea_setup.json           # ← FILL THIS OUT
│
├── data/                         # Experimental & results
│   ├── experimental/            # Sensor data
│   ├── fea_results/             # FEA outputs
│   ├── ml_models/               # Trained models
│   ├── load_cases.json          # ← FILL THIS OUT
│   └── optimization_config.json # ← FILL THIS OUT
│
├── notebooks/                    # Jupyter analysis
│   ├── data_analysis.ipynb
│   ├── ml_training.ipynb
│   └── results_viz.ipynb
│
├── docs/                         # Documentation
│   ├── PROJECT_ARCHITECTURE.md  ✅ Complete
│   ├── PROVIDE_THIS_DATA.md     ✅ Complete
│   └── API_DOCUMENTATION.md     (to be created)
│
└── project_timeline.json        # ← FILL THIS OUT
```

---

## 🚀 Quick Start

### For Viewing Current Interface
```bash
# Start web server
cd /Users/yiannisshamtani/Bicycleproject_website
python3 -m http.server 8000

# Open in browser:
http://localhost:8000/viewer3d.html    # 3D interface
http://localhost:8000/index.html       # 2D interface
```

### For Full Platform Development
1. **Provide required data** (see PROVIDE_THIS_DATA.md)
2. **Install Python dependencies** (requirements.txt to be created)
3. **Configure FEA software** connection
4. **Run backend server** (FastAPI)
5. **Access web interface**

---

## 📖 Documentation

### Read These First
1. **PROJECT_ARCHITECTURE.md** - Full technical architecture
2. **PROVIDE_THIS_DATA.md** - **⭐ START HERE** - Exactly what to provide
3. **NEXT_STEPS.md** - Detailed workflow and timeline

### Reference Docs
- **ARCHITECTURE_3D.md** - 3D visualization details
- **FRAME_IMPROVEMENTS.md** - SVG frame visualization
- **QUICKSTART.md** - Basic usage guide

---

## 🎯 What You Need to Do RIGHT NOW

### Priority 1: Critical Files (Do First!)
1. **Export Fusion 360 model**
   - Format: `.f3d` or `.step`
   - Location: `/models/cad/bike_frame.f3d`

2. **Fill out `bike_parameters.json`**
   - Template in PROVIDE_THIS_DATA.md
   - Define all design variables and ranges

3. **Fill out `material_properties.json`**
   - Material type, density, E, ν, σ_y
   - Template provided

4. **Fill out `fea_setup.json`**
   - Which FEA software (ANSYS/Abaqus/Fusion/other)
   - API access, simulation time, resources

### Priority 2: Planning Files (Do Second)
5. **Fill out `load_cases.json`**
   - Sprint, climbing, braking scenarios
   - Force values and boundary conditions

6. **Fill out `optimization_config.json`**
   - Objective priorities
   - Constraints
   - Algorithm settings

7. **Fill out `project_timeline.json`**
   - Milestones and deadlines
   - Team roles

---

## ⏰ Timeline

| Week | Phase | You Do | I Build |
|------|-------|--------|---------|
| 1 | Setup | Provide files 1-4 | Backend foundation |
| 2 | Integration | Set up FEA access | FEA automation |
| 3-4 | Baseline | Validate one FEA run | ML surrogate training |
| 5-6 | Training | Collect experimental data | Optimization engine |
| 7-8 | Optimization | Review results | Pareto analysis |
| 9-10 | Validation | Build prototype | Final reporting tools |

---

## 🛠️ Technology Stack

### Frontend
- **Three.js** - 3D visualization
- **Chart.js + Plotly** - Data visualization
- **WebSocket** - Real-time updates
- **Vanilla JS** - No framework overhead

### Backend (To Be Implemented)
- **FastAPI** - Modern Python web framework
- **pymoo** - Multi-objective optimization
- **scikit-learn** - Machine learning
- **TensorFlow/PyTorch** - Deep learning (optional)
- **pyansys** - ANSYS automation
- **PostgreSQL** - Database
- **Celery** - Task queue for long-running jobs

### Analysis
- **NumPy/SciPy** - Numerical computing
- **pandas** - Data analysis
- **Matplotlib/Plotly** - Visualization
- **Jupyter** - Interactive notebooks

---

## 📊 Expected Outcomes

### Technical Deliverables
1. ✅ Web-based optimization platform
2. ✅ Automated FEA workflow
3. ✅ Trained ML surrogate models
4. ✅ Pareto-optimal design set
5. ✅ Performance comparison database
6. ✅ Documentation and code

### Learning Outcomes
1. ✅ Experimental measurement skills
2. ✅ FEA modeling proficiency
3. ✅ ML/AI integration experience
4. ✅ Multi-objective optimization understanding
5. ✅ Engineering decision-making
6. ✅ Project management capability

### Academic Deliverables
1. Final report with all analyses
2. Presentation of findings
3. Prototype (optional)
4. Validated computational models
5. Optimization workflow
6. Team reflection

---

## 🔄 Workflow Example

```
1. You provide: Fusion 360 model + parameters
   ↓
2. System generates: Parametric FEA models
   ↓
3. System runs: Batch FEA simulations (DOE)
   ↓
4. System trains: ML surrogate model
   ↓
5. System optimizes: NSGA-II search
   ↓
6. You review: Pareto front via web interface
   ↓
7. You select: Optimal design
   ↓
8. System validates: Full FEA of chosen design
   ↓
9. You manufacture: Prototype
   ↓
10. You test: Experimental validation
```

---

## 💡 Key Features

### For Experimental Integration
- Import sensor data (CSV, JSON, HDF5)
- Synchronize with FEA timestamps
- Validation metrics (experiment vs simulation)
- Strain gauge mapping to FEA nodes

### For FEA Automation
- Parametric model generation
- Automatic meshing
- Batch simulation management
- Results extraction and storage
- Convergence checking

### For Machine Learning
- Design of Experiments (DOE)
- Surrogate model training
- Active learning for efficient sampling
- Uncertainty quantification
- Model validation dashboard

### For Optimization
- Multi-objective genetic algorithm (NSGA-II)
- Constraint handling
- Pareto front visualization
- Design trade-off analysis
- Interactive design selection

### For Visualization
- 3D frame geometry
- FEA results overlay (stress, displacement)
- Parameter sensitivity charts
- Optimization progress animation
- Comparative analysis tools

---

## 🎓 Alignment with Learning Objectives

| Learning Objective | Platform Feature |
|-------------------|------------------|
| Experimental Skills | Data ingestion, sensor integration, validation |
| Computational Modelling | Automated FEA, material models, validation |
| ML & Optimization | Surrogate models, NSGA-II, Pareto analysis |
| Engineering Judgement | Trade-off visualization, constraint management |
| Teamwork & PM | Modular architecture, documentation, version control |

---

## 📞 Next Steps

### Immediate (Today)
1. Read **PROVIDE_THIS_DATA.md** completely
2. Export your Fusion 360 file
3. Start filling out JSON templates

### This Week
4. Complete all 7 required files
5. Set up FEA software access
6. Send me the files

### Next 2-3 Weeks
7. I build the complete platform
8. You test and provide feedback
9. We integrate your experimental data
10. Start optimization runs

---

## ✅ Success Criteria

Platform is successful when:
- [x] Web interface loads and is usable
- [ ] FEA runs automatically from parameters
- [ ] ML model predicts performance accurately
- [ ] Optimization finds Pareto-optimal designs
- [ ] Experimental data validates predictions
- [ ] Team can use platform independently
- [ ] Results support academic deliverables

---

## 🏆 Final Goal

**A complete research platform that:**
1. Integrates experimental, computational, and ML methods
2. Automates the design optimization workflow
3. Produces validated, manufacturable designs
4. Demonstrates all learning objectives
5. Supports academic reporting and presentation
6. Scales to future projects

---

## 📧 Contact & Support

**Current Status:** ✅ Infrastructure ready, ⏳ Waiting for your data

**Action Required:** Fill out templates in PROVIDE_THIS_DATA.md

**Estimated Build Time:** 2-3 weeks after receiving data

**Total Project Duration:** 8-10 weeks (per learning objectives)

---

**Let's build an amazing optimization platform for your research! 🚴‍♂️🚀**

---

*Last Updated: 2026-02-05*
*Platform Version: 1.0-alpha*
*Status: Foundation Complete, Awaiting Data*
