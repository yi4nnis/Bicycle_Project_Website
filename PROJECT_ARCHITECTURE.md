# Multi-Objective Bike Frame Optimization - Full Research Platform Architecture

## Project Title
**Multi-Objective Optimisation of High-Performance Bicycle Frames Using Machine Learning**

---

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     WEB INTERFACE (Frontend)                 │
│  ┌─────────────┬─────────────┬─────────────┬──────────────┐ │
│  │  3D Viewer  │ Parameters  │  ML Control │  Results     │ │
│  │  (Three.js) │  Controls   │  Dashboard  │  Visualization│ │
│  └─────────────┴─────────────┴─────────────┴──────────────┘ │
└────────────────────────┬────────────────────────────────────┘
                         │ REST API / WebSocket
┌────────────────────────▼────────────────────────────────────┐
│                   PYTHON BACKEND (Flask/FastAPI)             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Core Optimization Engine                 │   │
│  │  • Multi-objective optimization (NSGA-II/III)        │   │
│  │  • ML surrogate model management                     │   │
│  │  • Design space exploration                          │   │
│  │  • Pareto front analysis                             │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
┌───────▼──────┐  ┌──────▼──────┐  ┌────▼─────────┐
│ FEA Module   │  │  ML Module  │  │ Data Module  │
│              │  │             │  │              │
│ • ANSYS API  │  │ • TensorFlow│  │ • PostgreSQL │
│ • Abaqus     │  │ • PyTorch   │  │ • Time-series│
│ • Fusion API │  │ • Sklearn   │  │ • Sensor data│
│ • Mesh gen   │  │ • Surrogate │  │ • FEA results│
└──────────────┘  └─────────────┘  └──────────────┘
```

---

## Technology Stack

### **Frontend (Web Interface)**
```javascript
{
  "3D_Visualization": "Three.js + WebGL",
  "UI_Framework": "React (or Vue.js) - optional, can stay vanilla JS",
  "Charts": "Chart.js + Plotly.js (for Pareto fronts)",
  "Real-time": "WebSocket for live updates",
  "State_Management": "Redux (if using React)"
}
```

### **Backend (Python)**
```python
{
  "Web_Framework": "FastAPI (modern) or Flask (simpler)",
  "Optimization": "pymoo (NSGA-II/III), scipy.optimize",
  "Machine_Learning": "scikit-learn, TensorFlow/PyTorch",
  "FEA_Integration": "pyansys, abaqus-python, Fusion 360 API",
  "Numerical": "NumPy, SciPy, pandas",
  "Surrogate_Models": "scikit-learn (GP, RF), PyKrige",
  "Database": "PostgreSQL + SQLAlchemy",
  "Task_Queue": "Celery (for long-running FEA jobs)"
}
```

### **FEA Software**
```
Primary: ANSYS Mechanical or Fusion 360 Simulation
Alternative: Abaqus, CalculiX (open-source)
```

### **Data Storage**
```
• PostgreSQL: Structured data (designs, parameters, results)
• HDF5: Large arrays (FEA results, sensor data)
• JSON: Configuration files
• CSV: Experimental data export
```

---

## Detailed Component Specifications

### **1. Experimental Data Integration Module**

#### Purpose
Collect, store, and validate rider-induced loading data from instrumented rig.

#### Components
```python
experimental/
├── data_acquisition.py      # Sensor data collection
├── data_cleaning.py          # Noise removal, filtering
├── load_case_generator.py    # Create FEA boundary conditions
└── validation_metrics.py     # Compare FEA vs experimental
```

#### Data Format
```python
{
  "timestamp": "2026-02-05T10:30:00",
  "load_case": "sprint",
  "sensors": {
    "strain_gauge_1": [values...],
    "strain_gauge_2": [values...],
    "load_cell_pedal_L": [values...],
    "load_cell_pedal_R": [values...],
    "load_cell_handlebar": [values...]
  },
  "rider_info": {
    "mass": 75,  # kg
    "power": 800  # watts
  }
}
```

#### What You Need to Provide
- [ ] Sensor types and locations
- [ ] Sampling frequency
- [ ] Load case scenarios (sprint, climbing, braking, etc.)
- [ ] Data file format from your data acquisition system
- [ ] Calibration information

---

### **2. FEA Integration Module**

#### Purpose
Automate finite element analysis for multiple design variants.

#### Components
```python
fea/
├── model_generator.py        # Parametric CAD → FEA model
├── mesh_generator.py          # Automatic meshing
├── boundary_conditions.py     # Apply loads from experimental data
├── solver_interface.py        # Run ANSYS/Abaqus
├── results_extractor.py       # Extract stress, displacement, etc.
└── validation.py              # Compare to experimental strains
```

#### Workflow
```
1. Parametric CAD model (Fusion 360)
   ↓
2. Export to FEA format (STEP → ANSYS)
   ↓
3. Apply material properties
   ↓
4. Apply boundary conditions (from experimental data)
   ↓
5. Mesh generation (automatic)
   ↓
6. Solve (static, modal, fatigue)
   ↓
7. Extract results (stress, displacement, safety factor)
   ↓
8. Store in database
```

#### What You Need to Provide
- [ ] FEA software you're using (ANSYS, Abaqus, Fusion, other?)
- [ ] Fusion 360 parametric model file (.f3d)
- [ ] Material properties (E, ν, ρ, σ_y, etc.)
- [ ] Load cases definition
- [ ] Mesh settings (element size, type)
- [ ] Desired output metrics

---

### **3. Machine Learning Module**

#### Purpose
Train surrogate models to predict FEA results quickly, enabling efficient optimization.

#### ML Workflow
```
Training Phase:
1. Generate design samples (Latin Hypercube or DOE)
2. Run FEA for each sample
3. Train ML model (input: geometry params → output: performance)
4. Validate model accuracy

Optimization Phase:
1. Use ML model for fast predictions (milliseconds vs hours)
2. Guide optimization algorithm
3. Validate best designs with real FEA
```

#### ML Models to Use
```python
{
  "Surrogate_Models": [
    "Gaussian Process Regression (best for small datasets)",
    "Random Forest (robust, fast)",
    "Neural Network (for complex relationships)",
    "Kriging (spatial interpolation)"
  ],
  "Optimization": [
    "NSGA-II (multi-objective genetic algorithm)",
    "NSGA-III (many-objective version)",
    "Bayesian Optimization (sample-efficient)"
  ]
}
```

#### Implementation
```python
ml/
├── surrogate_model.py        # Train ML models
├── doe_generator.py           # Design of experiments
├── model_selection.py         # Compare ML approaches
├── uncertainty_quantification.py  # Model confidence
└── active_learning.py         # Adaptive sampling
```

#### What You Need to Provide
- [ ] Initial training dataset (how many FEA runs can you afford?)
- [ ] Computational budget (how long per FEA simulation?)
- [ ] Preferred ML library (scikit-learn, TensorFlow, PyTorch?)

---

### **4. Multi-Objective Optimization Module**

#### Objectives
Based on your project description:

**Primary Objectives:**
1. **Minimize mass** (lighter frame)
2. **Maximize stiffness** (better power transfer)
3. **Maximize strength** (higher safety factor)
4. **Optimize compliance** (comfort vs stiffness trade-off)

#### Constraints
```python
constraints = {
    "safety_factor": {"min": 1.5},  # Must not fail
    "mass": {"max": 1200},  # grams
    "geometry": {
        "seat_tube_diameter": {"min": 28.6, "max": 34.9},
        "head_tube_angle": {"min": 71, "max": 76},
        "wall_thickness": {"min": 0.8, "max": 2.5}
    },
    "manufacturing": {
        "min_wall_thickness": 0.8,  # mm
        "max_aspect_ratio": 50  # tube length/diameter
    }
}
```

#### Optimization Algorithm
```python
optimization/
├── nsga2.py                  # NSGA-II implementation
├── nsga3.py                  # NSGA-III for many objectives
├── pareto_front.py           # Pareto front analysis
├── design_explorer.py        # Interactive exploration
└── sensitivity_analysis.py   # Parameter importance
```

#### What You Need to Provide
- [ ] Objective priority ranking
- [ ] Constraint values (min/max for each)
- [ ] Design variable ranges
- [ ] Population size for genetic algorithm
- [ ] Number of generations
- [ ] Computational budget

---

### **5. Web Interface & Visualization**

#### Features
```
Dashboard:
├── 3D Frame Viewer (Three.js)
├── Parameter Controls
├── Optimization Status
├── Pareto Front Visualization (3D/parallel coordinates)
├── Design Comparison Tool
├── Experimental Data Overlay
├── FEA Results Visualization
│   ├── Stress distribution (color map)
│   ├── Displacement animation
│   └── Modal analysis
└── Export Tools
```

#### Real-time Features
- Live optimization progress
- Design evolution animation
- Interactive Pareto front exploration
- Comparative analysis (baseline vs optimized)

---

## File Structure

```
Bicycleproject_website/
├── frontend/
│   ├── index.html
│   ├── viewer3d.html
│   ├── js/
│   │   ├── three.min.js
│   │   ├── viewer.js
│   │   ├── optimization-viz.js
│   │   └── pareto-plot.js
│   └── css/
│       └── styles.css
│
├── backend/
│   ├── app.py                    # FastAPI application
│   ├── config.py                 # Configuration
│   │
│   ├── api/
│   │   ├── routes.py             # API endpoints
│   │   └── websocket.py          # Real-time updates
│   │
│   ├── experimental/
│   │   ├── data_loader.py
│   │   ├── load_cases.py
│   │   └── validation.py
│   │
│   ├── fea/
│   │   ├── ansys_interface.py
│   │   ├── fusion_interface.py
│   │   ├── model_generator.py
│   │   └── results_parser.py
│   │
│   ├── ml/
│   │   ├── surrogate_model.py
│   │   ├── doe.py
│   │   ├── trainer.py
│   │   └── predictor.py
│   │
│   ├── optimization/
│   │   ├── nsga2.py
│   │   ├── objectives.py
│   │   ├── constraints.py
│   │   └── pareto.py
│   │
│   └── database/
│       ├── models.py             # SQLAlchemy models
│       └── queries.py
│
├── data/
│   ├── experimental/             # Sensor data
│   ├── fea_results/              # FEA outputs
│   ├── ml_models/                # Trained models
│   └── optimized_designs/        # Best designs
│
├── models/
│   ├── cad/                      # Fusion 360 files
│   ├── fea/                      # FEA models
│   └── 3d/                       # Web-ready 3D models
│
├── notebooks/
│   ├── data_analysis.ipynb       # Jupyter notebooks
│   ├── ml_training.ipynb
│   └── results_visualization.ipynb
│
├── tests/
│   ├── test_fea.py
│   ├── test_ml.py
│   └── test_optimization.py
│
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── USER_GUIDE.md
│   └── TECHNICAL_REPORT.md
│
└── requirements.txt              # Python dependencies
```

---

## Python Dependencies

```txt
# requirements.txt

# Web Framework
fastapi==0.104.1
uvicorn==0.24.0
websockets==12.0

# FEA Integration
# pyansys==0.64.0  # If using ANSYS
# (Fusion 360 API via requests)

# Machine Learning
scikit-learn==1.3.2
tensorflow==2.15.0  # or pytorch
pandas==2.1.3
numpy==1.26.2

# Optimization
pymoo==0.6.0.1
scipy==1.11.4

# Surrogate Models
scikit-optimize==0.9.0
GPy==1.10.0

# Database
sqlalchemy==2.0.23
psycopg2-binary==2.9.9

# Task Queue
celery==5.3.4
redis==5.0.1

# Data Processing
h5py==3.10.0
openpyxl==3.1.2

# Visualization
plotly==5.18.0
matplotlib==3.8.2

# Utilities
pydantic==2.5.0
python-dotenv==1.0.0
requests==2.31.0
```

---

## Workflow for Your Project

### **Phase 1: Experimental Setup** (Weeks 1-2)
```
Your Team:
1. Design and build instrumented rig
2. Install sensors (strain gauges, load cells)
3. Collect loading data for different scenarios
4. Export data in CSV/JSON format

My System:
1. Data ingestion module
2. Load case database
3. Validation metrics calculator
```

### **Phase 2: FEA Baseline** (Weeks 3-4)
```
Your Team:
1. Provide Fusion 360 parametric model
2. Define material properties
3. Define mesh settings
4. Validate one FEA run against experimental data

My System:
1. Automated FEA runner
2. Results database
3. Baseline performance metrics
```

### **Phase 3: DOE & ML Training** (Weeks 5-6)
```
Automated:
1. Generate design variants (Latin Hypercube)
2. Run FEA for each (batch processing)
3. Train ML surrogate models
4. Validate model accuracy

My System:
1. DOE generator
2. Batch FEA scheduler
3. ML training pipeline
4. Model validation dashboard
```

### **Phase 4: Optimization** (Weeks 7-8)
```
Automated:
1. Run NSGA-II optimization
2. Generate Pareto front
3. Evaluate trade-offs
4. Select optimal designs

My System:
1. Multi-objective optimizer
2. Pareto visualization
3. Design comparison tool
4. Export best designs
```

### **Phase 5: Validation & Prototyping** (Weeks 9-10)
```
Your Team:
1. Run full FEA on optimized designs
2. Manufacture prototype
3. Test prototype on rig
4. Compare predictions to reality

My System:
1. Validation dashboard
2. Prediction vs reality plots
3. Error analysis
4. Final report generation
```

---

## What You MUST Provide Next

### **CRITICAL FILES:**

1. **Fusion 360 Parametric Model**
   - File: `bike_frame.f3d`
   - Must be parametric with named dimensions
   - Include: All tubes, joints, dropouts

2. **Parameter Definitions**
   ```json
   {
     "design_variables": [
       {"name": "seat_tube_diameter", "min": 28.6, "max": 34.9, "unit": "mm"},
       {"name": "head_tube_angle", "min": 71, "max": 76, "unit": "degrees"},
       {"name": "top_tube_length", "min": 520, "max": 580, "unit": "mm"},
       {"name": "down_tube_diameter", "min": 30, "max": 50, "unit": "mm"},
       {"name": "wall_thickness", "min": 0.8, "max": 2.5, "unit": "mm"}
     ]
   }
   ```

3. **Material Properties**
   ```json
   {
     "material": "Carbon Fiber Composite",
     "density": 1600,
     "youngs_modulus": 70000,
     "poissons_ratio": 0.3,
     "yield_strength": 600,
     "ultimate_strength": 800,
     "units": "SI (MPa, kg/m³, GPa)"
   }
   ```

4. **Load Cases** (from experimental data or literature)
   ```json
   {
     "load_cases": [
       {
         "name": "Sprint",
         "pedal_force": 1200,
         "handlebar_force": 300,
         "description": "Maximum power output"
       },
       {
         "name": "Climbing",
         "pedal_force": 800,
         "handlebar_force": 400,
         "description": "Standing climb"
       }
     ]
   }
   ```

5. **FEA Software Details**
   - Which software: ANSYS / Abaqus / Fusion 360 / Other?
   - Version number
   - License type (do you have API access?)
   - Do you have experience with scripting it?

6. **Computational Resources**
   - How long does one FEA simulation take?
   - How many can you run in parallel?
   - Total computational budget (hours/days)?

7. **Optimization Preferences**
   ```json
   {
     "objectives": {
       "minimize_mass": {"weight": 1.0, "priority": 1},
       "maximize_stiffness": {"weight": 1.0, "priority": 2},
       "maximize_safety_factor": {"weight": 1.0, "priority": 3},
       "optimize_compliance": {"weight": 0.5, "priority": 4}
     },
     "constraints": {
       "min_safety_factor": 1.5,
       "max_mass": 1200,
       "min_stiffness": 80
     }
   }
   ```

---

## Timeline

| Week | Phase | Deliverable |
|------|-------|-------------|
| 1-2 | Experimental Setup | Sensor data collection |
| 3-4 | FEA Baseline | Validated FEA model |
| 5-6 | ML Training | Surrogate models |
| 7-8 | Optimization | Pareto front |
| 9-10 | Validation | Prototype testing |

---

## Next Steps - ACTION ITEMS FOR YOU

Please provide:

1. ✅ **Fusion 360 file** (.f3d format)
   - Place in: `/Users/yiannisshamtani/Bicycleproject_website/models/cad/`

2. ✅ **Parameters JSON** (copy template above and fill in)
   - Save as: `bike_parameters.json`

3. ✅ **Material properties** (fill in template above)
   - Save as: `material_properties.json`

4. ✅ **FEA software info**
   - Which software?
   - Do you have API/scripting access?

5. ✅ **Load cases** (from your experimental plan)
   - What scenarios will you test?

6. ✅ **Optimization priorities**
   - Rank objectives 1-4

7. ✅ **Timeline**
   - Project deadline?
   - Milestone dates?

Once you provide these, I can build the complete research platform! 🚀
