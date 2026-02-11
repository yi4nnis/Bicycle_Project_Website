# FEA Results Integration Guide

## 📊 Purpose
This folder contains Finite Element Analysis (FEA) results from SolidWorks Simulation that will be visualized on the website.

---

## 🔬 **Step 1: Run FEA in SolidWorks**

### Setup Your Simulation Study:

1. **Open your bike frame in SolidWorks**
2. **Go to Simulation tab** → New Study
3. **Choose Study Type:** Static Analysis
4. **Apply Material** (from website material list):
   - Carbon Fiber (UD)
   - Carbon Fiber (3K Weave)
   - Titanium (Ti-6Al-4V)
   - Aluminum 6061-T6
   - Steel (4130 Chromoly)
   - Magnesium Alloy

### Apply Fixtures (Constraints):
- **Fixed Geometry:** Bottom bracket shell
- **Fixed Geometry:** Rear dropouts (axle mounting points)
- **Optional:** Head tube bearing surfaces

### Apply Loads (Forces):

#### **Load Case 1: Seated Pedaling**
- **Location:** Seat tube top (saddle mount)
- **Force:** 700 N (71 kg rider), vertical downward
- **Location:** Bottom bracket
- **Force:** 350 N (peak pedaling), alternating left/right

#### **Load Case 2: Standing Sprint**
- **Location:** Seat tube top
- **Force:** 900 N (rider weight shifted)
- **Location:** Bottom bracket  
- **Force:** 1200 N (max sprint power)

#### **Load Case 3: Out-of-Saddle Climbing**
- **Location:** Head tube (handlebar pull)
- **Force:** 300 N, rearward
- **Location:** Bottom bracket
- **Force:** 800 N

#### **Load Case 4: Impact (Pothole/Bump)**
- **Location:** Fork crown / Head tube
- **Force:** 2500 N, vertical upward (3g impact)

---

## 📤 **Step 2: Export FEA Results from SolidWorks**

### A. Export Result Data (CSV)

1. **Run the study** → View Results
2. **Right-click** on "Stress" plot → **List Selected**
3. **File** → **Save As** → Choose location:
   ```
   models/fea/stress_results_case1.csv
   ```
4. Repeat for each load case

### Export These Results:
- `stress_results_case1.csv` (Von Mises stress)
- `strain_results_case1.csv` (Equivalent strain)
- `displacement_results_case1.csv` (Total displacement)
- `safety_factor_case1.csv` (Factor of safety)

**Repeat for all 4 load cases**

### B. Export Result Images (PNG)

1. **Right-click** on graphics area → **Save Image As**
2. **Resolution:** 1920x1080 or higher
3. **Save to:**
   ```
   models/fea/stress_viz_case1.png
   models/fea/displacement_viz_case1.png
   ```

Include the color legend in the screenshot!

---

## 📁 **File Naming Convention**

```
stress_results_case1.csv        → Von Mises stress, seated pedaling
stress_results_case2.csv        → Von Mises stress, standing sprint
stress_results_case3.csv        → Von Mises stress, climbing
stress_results_case4.csv        → Von Mises stress, impact

displacement_results_case1.csv  → Total displacement
strain_results_case1.csv        → Equivalent strain
safety_factor_case1.csv         → Factor of safety

stress_viz_case1.png            → Stress visualization image
displacement_viz_case1.png      → Displacement visualization image
```

---

## 🎨 **Step 3: Create Summary JSON**

After running all analyses, create this file:

**File:** `models/fea/fea_summary.json`

```json
{
  "material": "Carbon Fiber (UD)",
  "frameSize": "56cm",
  "mass": 1100,
  "loadCases": [
    {
      "id": 1,
      "name": "Seated Pedaling",
      "maxStress": 145.7,
      "maxStressLocation": "Bottom bracket junction",
      "maxDisplacement": 2.3,
      "maxDisplacementLocation": "Top tube center",
      "minSafetyFactor": 4.2,
      "minSafetyFactorLocation": "Chainstay-BB junction",
      "stressImage": "models/fea/stress_viz_case1.png",
      "displacementImage": "models/fea/displacement_viz_case1.png"
    },
    {
      "id": 2,
      "name": "Standing Sprint",
      "maxStress": 287.3,
      "maxStressLocation": "Bottom bracket junction",
      "maxDisplacement": 5.1,
      "maxDisplacementLocation": "Head tube",
      "minSafetyFactor": 2.1,
      "minSafetyFactorLocation": "Chainstay-BB junction",
      "stressImage": "models/fea/stress_viz_case2.png",
      "displacementImage": "models/fea/displacement_viz_case2.png"
    },
    {
      "id": 3,
      "name": "Out-of-Saddle Climbing",
      "maxStress": 223.5,
      "maxStressLocation": "Seat tube-top tube junction",
      "maxDisplacement": 3.8,
      "maxDisplacementLocation": "Seat tube top",
      "minSafetyFactor": 2.7,
      "minSafetyFactorLocation": "Head tube",
      "stressImage": "models/fea/stress_viz_case3.png",
      "displacementImage": "models/fea/displacement_viz_case3.png"
    },
    {
      "id": 4,
      "name": "Impact (Pothole)",
      "maxStress": 412.8,
      "maxStressLocation": "Head tube-downtube junction",
      "maxDisplacement": 8.7,
      "maxDisplacementLocation": "Fork crown",
      "minSafetyFactor": 1.5,
      "minSafetyFactorLocation": "Head tube",
      "stressImage": "models/fea/stress_viz_case4.png",
      "displacementImage": "models/fea/displacement_viz_case4.png"
    }
  ],
  "overallResults": {
    "criticalLoadCase": "Impact (Pothole)",
    "designSafetyFactor": 1.5,
    "maxOperatingStress": 412.8,
    "yieldStrength": 620,
    "utilizationRatio": 0.67
  }
}
```

---

## 📊 **CSV Format Example**

Your exported CSV should look like this:

**stress_results_case1.csv:**
```csv
Node,X,Y,Z,Stress (MPa)
1,120.5,45.3,10.2,45.7
2,121.2,46.1,10.3,52.3
3,122.0,47.5,10.5,89.4
...
```

---

## ✅ **What the Website Will Display:**

Once you provide these files, the website will show:

1. **📊 FEA Results Dashboard**
   - Summary cards for each load case
   - Max stress, displacement, safety factor
   - Critical locations highlighted

2. **🎨 Visual Comparison**
   - Side-by-side stress/displacement images
   - Interactive load case selector
   - Color-coded severity indicators

3. **📈 Performance Charts**
   - Stress distribution graphs
   - Safety factor comparison
   - Material utilization

4. **⚠️ Critical Areas**
   - List of high-stress locations
   - Design recommendations
   - Optimization suggestions

5. **📥 Export Report**
   - PDF with all FEA results
   - Academic report format
   - Charts and visualizations included

---

## 🚀 **Quick Start (Use Example Data)**

If you don't have FEA results yet, I can generate **example template data** so you can see how it works on the website first!

Just let me know and I'll create sample JSON files.

---

## 📞 **Need Help?**

Common questions:

**Q: I don't have SolidWorks Simulation license**
- **A:** Use SolidWorks Student Edition (free for students) or use ANSYS/Abaqus and export similar data

**Q: My CSV files look different**
- **A:** Just make sure they have: Node locations (X,Y,Z) and Result values (Stress/Strain/Displacement)

**Q: Can I use experimental data instead?**
- **A:** YES! If you have strain gauge measurements, format them the same way

**Q: How do I get color-mapped 3D visualization?**
- **A:** I'll build a system that maps your CSV stress data onto the 3D STL model with color gradients
