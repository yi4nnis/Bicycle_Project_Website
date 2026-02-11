# 🔬 Complete FEA Setup & Data Extraction Guide

## 🎯 **Goal:** Get REAL stress, displacement, and safety factor data for your CAAD Optimo frame

---

## ✅ **STEP 1: Check Your SolidWorks Setup**

### Do you have SolidWorks Simulation?
- **SolidWorks Premium** → ✅ Includes Simulation
- **SolidWorks Professional** → ❌ Need to add Simulation
- **SolidWorks Student Edition** → ✅ Includes Simulation (FREE for students!)

### If you DON'T have Simulation:
**Option 1:** Get SolidWorks Student Edition (free)
- Go to: https://www.solidworks.com/sw/education/students.htm
- Download with your university email

**Option 2:** Use ANSYS Student (also free)
- Go to: https://www.ansys.com/academic/students
- I'll give you ANSYS instructions too

**Option 3:** I can help you use online FEA tools
- SimScale (free for students)
- OnShape + SimScale integration

---

## 🚀 **STEP 2: Open Your Frame in SolidWorks**

### Which file to use?
I recommend: **`bike_frame_only.step`** (simplest, just the frame)

1. **Open SolidWorks**
2. **File → Open**
3. Navigate to: `/Users/yiannisshamtani/Bicycleproject_website/models/cad/`
4. Select: **`bike_frame_only.step`**
5. Click **Options** → Check:
   - ✅ "Import multiple bodies as parts"
   - ✅ "Knit surfaces"
6. Click **OK**

### Wait for import (may take 1-2 minutes)

---

## 🔧 **STEP 3: Set Up FEA Study**

### Start Simulation:
1. **Simulation** tab (top ribbon) → **Study Advisor** → **New Study**
2. **Study Name:** `CAAD_Optimo_Load_Case_1_Seated_Pedaling`
3. **Type:** Static Analysis ✅
4. Click **OK**

---

## 🧪 **STEP 4: Apply Material**

### Right-click on the frame parts → **Apply/Edit Material**

**For Carbon Fiber (start with this):**
1. **Custom Materials** → **Add Material**
2. Enter these properties:

```
Material Name: Carbon Fiber UD (High Modulus)
Elastic Modulus: 135000 MPa (135 GPa)
Poisson's Ratio: 0.27
Shear Modulus: 5000 MPa
Mass Density: 1600 kg/m³
Tensile Strength: 620 MPa
Compressive Strength: 570 MPa
Yield Strength: 620 MPa
```

3. Click **OK** → **Apply** → **Close**

**Save this material for reuse!**

---

## 🔒 **STEP 5: Apply Fixtures (Constraints)**

### These tell SolidWorks what's held fixed:

### Fixture 1: Bottom Bracket Shell
1. **Right-click** "Fixtures" → **Fixed Geometry**
2. **Select** the bottom bracket shell (circular face where BB goes)
3. This represents the frame being held at the BB during testing
4. Click **OK** ✅

### Fixture 2: Rear Dropouts (Optional but recommended)
1. **Right-click** "Fixtures" → **Fixed Geometry**
2. **Select** the rear dropout faces (where rear wheel axle goes)
3. This simulates the wheel being installed
4. Click **OK** ✅

**Why these fixtures?**
- Bottom bracket is the stiffest point and main load transfer
- Dropouts constrain the rear triangle

---

## ⚡ **STEP 6: Apply Loads (CRITICAL!)**

Now we add the actual forces a rider applies!

### **LOAD CASE 1: Seated Pedaling** (Normal Riding)

#### Load 1A: Saddle Force (Rider Weight)
1. **Right-click** "External Loads" → **Force**
2. **Select** the top of the seat tube (where saddle clamp goes)
3. **Force Value:** `700 N` (71 kg rider × 9.81 m/s²)
4. **Direction:** Vertically downward (Y-axis, negative)
5. **Name:** "Saddle_Load_700N"
6. Click **OK**

#### Load 1B: Pedaling Force (Bottom Bracket)
1. **Right-click** "External Loads" → **Force**
2. **Select** one side of the bottom bracket shell
3. **Force Value:** `350 N` (peak single-leg pedaling force)
4. **Direction:** Downward and slightly rearward (simulate pedal stroke)
   - Y-component: -300 N
   - X-component: -170 N (rearward)
5. **Name:** "Pedal_Force_350N"
6. Click **OK**

---

## 🕸️ **STEP 7: Create Mesh**

### Right-click "Mesh" → **Create Mesh**

**Recommended Settings:**
- **Mesh Type:** Curvature-based mesh
- **Maximum Element Size:** `10 mm`
- **Minimum Element Size:** `2 mm`
- **Mesh Quality:** High ✅

**For critical areas (if needed):**
- Right-click Mesh → **Apply Mesh Control**
- Select: Bottom bracket, head tube, chainstays
- **Element Size:** `3 mm` (finer mesh)

Click **OK** and wait for mesh to generate (1-3 minutes)

**Check mesh quality:**
- Look for message: "Mesh generated successfully"
- Should see ~50,000 to 200,000 elements

---

## ▶️ **STEP 8: RUN THE STUDY!**

1. **Click** the green "Run This Study" button (top toolbar)
2. **Wait** for solver to complete (2-10 minutes depending on your computer)
3. **Watch** for "Study completed successfully" message

### If you get errors:
- "Mesh failed" → Simplify geometry (remove small holes/features)
- "Rigid body motion" → Check fixtures are properly applied
- "Singularities detected" → Reduce mesh size at sharp corners

---

## 📊 **STEP 9: VIEW RESULTS**

### Once study completes, you'll see results tree on left:

### A. View von Mises Stress:
1. **Right-click** "Stress" → **Edit Definition**
2. **Display:** von Mises
3. Click **OK**

**What you'll see:**
- Color map (blue = low stress, red = high stress)
- Legend with stress values

### B. View Displacement:
1. **Right-click** "Displacement" → **Edit Definition**
2. **Display:** Resultant displacement
3. Click **OK**

### C. View Factor of Safety:
1. **Right-click** "Factor of Safety" → **Edit Definition**
2. **Criterion:** Max von Mises Stress
3. **Factor of Safety Distribution** → **FOS < 2.0** (to see critical areas)
4. Click **OK**

---

## 💾 **STEP 10: EXTRACT THE DATA I NEED**

### This is the EXACT data I need for the website:

### A. Max Stress Value:
1. **Right-click** on Stress plot → **Probe**
2. **Options** → Select "At Location" → "Maximum"
3. **Note down:**
   - Max stress value: `___ MPa`
   - Location: `___` (e.g., "Bottom bracket shell - chainstay junction")

### B. Max Displacement Value:
1. **Right-click** on Displacement plot → **Probe**
2. **Options** → Select "At Location" → "Maximum"
3. **Note down:**
   - Max displacement: `___ mm`
   - Location: `___`

### C. Min Safety Factor:
1. **Right-click** on Factor of Safety plot → **Probe**
2. **Options** → Select "At Location" → "Minimum"
3. **Note down:**
   - Min safety factor: `___` (e.g., 2.5)
   - Location: `___`

### D. Export Stress Data (CSV):
1. **Right-click** on Stress plot → **List Selected**
2. **File** → **Save As**
3. Save to: `/Users/yiannisshamtani/Bicycleproject_website/models/fea/stress_case1_raw.csv`

### E. Export Images:
1. **Right-click** on graphics area → **Save Image As**
2. **Resolution:** 1920x1080
3. Save as: `/Users/yiannisshamtani/Bicycleproject_website/models/fea/stress_viz_case1.png`

**Repeat for displacement image:**
- Save as: `displacement_viz_case1.png`

---

## 📋 **STEP 11: Fill Out This Data Template**

**Copy this and fill in YOUR values:**

```json
{
  "loadCase": 1,
  "name": "Seated Pedaling",
  "description": "Normal riding - 700N saddle load + 350N pedaling force",
  
  "maxStress": ___ ,     ← PUT YOUR VALUE HERE (e.g., 145.7)
  "maxStressLocation": "___",     ← DESCRIBE LOCATION
  
  "maxDisplacement": ___ ,     ← PUT YOUR VALUE (e.g., 2.3)
  "maxDisplacementLocation": "___",
  
  "minSafetyFactor": ___ ,     ← PUT YOUR VALUE (e.g., 4.2)
  "minSafetyFactorLocation": "___",
  
  "equivalentStrain": ___ ,     ← From strain plot (optional)
  "verticalCompliance": ___ ,     ← Vertical displacement at top tube center
  "horizontalStiffness": ___      ← Force / lateral displacement at BB
}
```

**Send me this data and I'll integrate it into the website!**

---

## 🔄 **STEP 12: Repeat for Other Load Cases**

You need to run **4 different load cases** to match the website:

### Load Case 2: Standing Sprint
- **Saddle:** 900 N (rider shifts weight)
- **Pedal:** 1200 N (max sprint power)
- **Study name:** `CAAD_Optimo_Load_Case_2_Sprint`

### Load Case 3: Out-of-Saddle Climbing
- **Saddle:** 500 N (less weight on saddle)
- **Handlebars:** 300 N (pulling on bars, apply to head tube)
- **Pedal:** 800 N
- **Study name:** `CAAD_Optimo_Load_Case_3_Climbing`

### Load Case 4: Impact (Pothole)
- **Fork crown/head tube:** 2500 N (sudden upward impact, 3g deceleration)
- **Study name:** `CAAD_Optimo_Load_Case_4_Impact`

**For each case, extract the same data as Step 11**

---

## 📤 **STEP 13: Send Me The Data**

### Option 1: Fill out the JSON template for all 4 load cases
**Send me a file like this:**

```json
{
  "loadCases": [
    {
      "id": 1,
      "name": "Seated Pedaling",
      "maxStress": YOUR_VALUE_HERE,
      "maxStressLocation": "YOUR_LOCATION",
      // ... etc
    },
    {
      "id": 2,
      "name": "Standing Sprint",
      "maxStress": YOUR_VALUE_HERE,
      // ... etc
    }
    // ... cases 3 and 4
  ]
}
```

### Option 2: Just tell me the numbers!
Say something like:
```
Load Case 1 (Seated):
- Max stress: 156.8 MPa at bottom bracket shell
- Max displacement: 2.7 mm at top tube center
- Min safety factor: 3.9 at chainstay junction

Load Case 2 (Sprint):
- Max stress: 298.5 MPa at BB shell
...etc
```

### Option 3: Send me the CSV files
Just export the CSV files from SolidWorks and send them to me. I'll parse them!

---

## 🆘 **TROUBLESHOOTING**

### "I don't have SolidWorks Simulation"
→ Use **SolidWorks Student Edition** (free with .edu email)
→ Or use **SimScale** (web-based, free): https://www.simscale.com/

### "Study takes too long to run"
→ Increase mesh element size to 15mm
→ Remove small features (cable guides, etc.)
→ Simplify to just main tubes

### "Results look weird/unrealistic"
→ Check fixtures are correct
→ Verify force directions are right
→ Make sure units are consistent (N, MPa, mm)

### "I need help with specific steps"
→ Take screenshots at any step
→ Tell me where you're stuck
→ I'll guide you through!

---

## 📊 **ALTERNATIVE: Use My Python Script**

If you can export the basic CSV from SolidWorks, I can write a Python script to automatically:
- Parse your CSV files
- Extract max/min values
- Find critical locations
- Generate the JSON for the website

**Just export the CSV and send it to me!**

---

## ⏱️ **Time Estimate:**

- **First time setup:** 1-2 hours
- **Running each study:** 5-15 minutes
- **Extracting data:** 5 minutes per study
- **Total for all 4 load cases:** ~2-3 hours

**This is totally worth it for your academic project!** 🎓

---

## 📞 **What Do You Need From Me?**

Tell me:
1. ✅ Do you have SolidWorks with Simulation?
2. ✅ Which load case should we start with?
3. ✅ Do you want me to create data templates?
4. ✅ Should I make an automated parser script?

**Let's get this done!** 💪
