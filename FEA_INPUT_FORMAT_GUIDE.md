# 📊 FEA Results Input Format Guide

## 🎯 **QUICK ANSWER:**

You have **3 options** for inputting FEA results:

---

## ⭐ **OPTION 1: CSV Files (Best - Fully Automated)**

### **What to Export from SolidWorks:**

For each load case, export **3 CSV files**:

#### **1. Stress Results CSV:**
```
Filename: stress_case1_raw.csv

How to Export in SolidWorks:
1. Right-click on "Stress" plot
2. Click "List Selected"
3. File → Save As
4. Save to: models/fea/stress_case1_raw.csv
```

**CSV Format (example):**
```csv
Node,X,Y,Z,VON: von Mises Stress
1,120.5,45.3,10.2,45.7
2,121.2,46.1,10.3,52.3
3,122.0,47.5,10.5,89.4
4,119.8,44.2,10.1,145.7
...
```

#### **2. Displacement Results CSV:**
```
Filename: displacement_case1_raw.csv

How to Export:
1. Right-click on "Displacement" plot
2. Click "List Selected"
3. File → Save As
4. Save to: models/fea/displacement_case1_raw.csv
```

**CSV Format (example):**
```csv
Node,X,Y,Z,URES: Resultant Displacement
1,120.5,45.3,10.2,0.5
2,121.2,46.1,10.3,0.8
3,122.0,47.5,10.5,1.2
4,119.8,44.2,10.1,2.3
...
```

#### **3. Safety Factor Results CSV:**
```
Filename: safety_factor_case1_raw.csv

How to Export:
1. Right-click on "Factor of Safety" plot
2. Click "List Selected"
3. File → Save As
4. Save to: models/fea/safety_factor_case1_raw.csv
```

**CSV Format (example):**
```csv
Node,X,Y,Z,FOS
1,120.5,45.3,10.2,5.2
2,121.2,46.1,10.3,4.8
3,122.0,47.5,10.5,3.1
4,119.8,44.2,10.1,4.2
...
```

### **Then Run Parser:**
```bash
python3 parse_fea_csv.py
```

**✅ Parser automatically:**
- Finds max stress (145.7 MPa from node 4)
- Finds max displacement (2.3 mm from node 4)
- Finds min safety factor (3.1 from node 3)
- Creates `fea_summary.json` for website

### **Repeat for All 4 Load Cases:**
```
Load Case 1: Seated Pedaling
  → stress_case1_raw.csv
  → displacement_case1_raw.csv
  → safety_factor_case1_raw.csv

Load Case 2: Standing Sprint
  → stress_case2_raw.csv
  → displacement_case2_raw.csv
  → safety_factor_case2_raw.csv

Load Case 3: Out-of-Saddle Climbing
  → stress_case3_raw.csv
  → displacement_case3_raw.csv
  → safety_factor_case3_raw.csv

Load Case 4: Impact (Pothole)
  → stress_case4_raw.csv
  → displacement_case4_raw.csv
  → safety_factor_case4_raw.csv
```

**Total: 12 CSV files** (but parser does all the work!)

---

## 📝 **OPTION 2: Fill Out Template (Simple)**

### **Use the Template:**

Open: `FEA_DATA_TEMPLATE.txt`

**Just fill in the blanks:**

```
==================================================
LOAD CASE 1: SEATED PEDALING
==================================================
Results:
  Max von Mises Stress: 145.7 MPa
  Location: Bottom bracket shell - chainstay junction
  
  Max Displacement: 2.3 mm
  Location: Top tube center (vertical)
  
  Min Safety Factor: 4.2
  Location: BB shell weld zone
  
  Vertical Compliance: 8.5 mm
  Horizontal Stiffness: 42.3 N/mm

==================================================
LOAD CASE 2: STANDING SPRINT
==================================================
Results:
  Max von Mises Stress: 287.3 MPa
  Location: Bottom bracket shell - chainstay junction
  
  Max Displacement: 5.1 mm
  Location: Head tube (lateral flex)
  
  Min Safety Factor: 2.1
  Location: Chainstay root (drive side)
  
  Vertical Compliance: 15.2 mm
  Horizontal Stiffness: 25.8 N/mm

... (cases 3 and 4)
```

**Then send to me (AI assistant) and I'll create the JSON!**

---

## 💬 **OPTION 3: Just Tell Me Numbers (Easiest)**

### **Just Give Me These Values:**

For each load case, I need **3 numbers**:

**Load Case 1 (Seated Pedaling):**
- Max Stress: ___ MPa
- Max Displacement: ___ mm
- Min Safety Factor: ___

**Load Case 2 (Standing Sprint):**
- Max Stress: ___ MPa
- Max Displacement: ___ mm
- Min Safety Factor: ___

**Load Case 3 (Climbing):**
- Max Stress: ___ MPa
- Max Displacement: ___ mm
- Min Safety Factor: ___

**Load Case 4 (Impact):**
- Max Stress: ___ MPa
- Max Displacement: ___ mm
- Min Safety Factor: ___

**That's it! Just 12 numbers total.**

I'll format everything else (locations, descriptions, metadata, etc.)

---

## 🎯 **WHERE TO FIND THESE VALUES IN SOLIDWORKS:**

### **Max Stress:**
1. After study runs, click "Stress" in results tree
2. See color legend on right side
3. **Top number** = Max stress (usually red zone)
4. Right-click → **Probe** → Click red area → See exact value

### **Max Displacement:**
1. Click "Displacement" in results tree
2. See legend on right
3. **Top number** = Max displacement
4. Right-click → **Probe** → Click to see exact value

### **Min Safety Factor:**
1. Click "Factor of Safety" in results tree
2. See legend on right
3. **Bottom number** = Min safety factor (usually red zone)
4. Right-click → **Probe** → Click red area → See exact value

---

## 📸 **VISUAL GUIDE: Where to Look**

### **SolidWorks Results Screen:**

```
┌────────────────────────────────────────────┐
│ Results Tree:                              │
│  ✅ Stress                     ← Click here│
│  ✅ Displacement               ← Click here│
│  ✅ Factor of Safety           ← Click here│
└────────────────────────────────────────────┘

Right side shows:
┌──────────────┐
│ Legend:      │
│ 145.7 MPa ← MAX (red)
│ 120.3 MPa    │
│ 95.8 MPa     │
│ 71.2 MPa     │
│ 46.7 MPa     │
│ 22.1 MPa ← MIN (blue)
└──────────────┘

Right-click plot → "Probe" → Click red area
→ Shows: "145.7 MPa at Node 1234 (Bottom bracket shell)"
```

---

## 🔄 **COMPLETE WORKFLOW:**

### **Best Workflow (Option 1 - CSV):**
```bash
# 1. Export CSVs from SolidWorks (12 files total)
#    → Save to models/fea/

# 2. Run parser
python3 parse_fea_csv.py

# 3. Swap to real data
python3 swap_to_real_data.py

# 4. Refresh browser
# DONE! Your data is on the website!
```

### **Quick Workflow (Option 3 - Numbers):**
```
1. Run FEA in SolidWorks
2. Write down 12 numbers (3 per load case)
3. Tell me the numbers
4. I create JSON for you
5. You copy JSON to models/fea/fea_summary.json
6. Run: python3 swap_to_real_data.py
7. Refresh browser - DONE!
```

---

## 📋 **DATA TEMPLATE (Copy This):**

**If using Option 3, fill this out and send to me:**

```
=== FEA RESULTS ===

Material: Carbon Fiber (UD)
Frame Size: 56 cm
Estimated Mass: 1100 g

LOAD CASE 1: SEATED PEDALING
  Max Stress: ___ MPa
  Location: _______________
  Max Displacement: ___ mm
  Location: _______________
  Min Safety Factor: ___
  Location: _______________

LOAD CASE 2: STANDING SPRINT
  Max Stress: ___ MPa
  Location: _______________
  Max Displacement: ___ mm
  Location: _______________
  Min Safety Factor: ___
  Location: _______________

LOAD CASE 3: OUT-OF-SADDLE CLIMBING
  Max Stress: ___ MPa
  Location: _______________
  Max Displacement: ___ mm
  Location: _______________
  Min Safety Factor: ___
  Location: _______________

LOAD CASE 4: IMPACT (POTHOLE)
  Max Stress: ___ MPa
  Location: _______________
  Max Displacement: ___ mm
  Location: _______________
  Min Safety Factor: ___
  Location: _______________
```

---

## ⚡ **QUICK DECISION GUIDE:**

**Choose your option:**

### **You're Comfortable with SolidWorks CSV Export:**
→ Use **Option 1 (CSV files)**
→ Fully automated, most accurate

### **You Just Want to Get Numbers Quickly:**
→ Use **Option 3 (Tell me numbers)**
→ Fastest for you, I do the formatting

### **You Want to Fill Out a Form:**
→ Use **Option 2 (Template)**
→ Middle ground, structured

**Any option works perfectly!** Pick what's easiest for you! 🎯

---

## 🆘 **COMMON QUESTIONS:**

**Q: Do I need to export ALL nodes?**
A: No! Parser only needs max/min values. Export what SolidWorks gives you.

**Q: What if column names are different?**
A: Parser handles multiple column naming conventions automatically.

**Q: Can I just screenshot the results?**
A: Yes! Send screenshots, I'll read the values and create JSON for you.

**Q: What if I don't have all 4 load cases?**
A: Start with what you have! Even 1 load case is useful.

**Q: Can locations be approximate?**
A: Yes! "Bottom bracket area" is fine, doesn't need exact node numbers.

**Q: Do I need to be super precise?**
A: No! Round to 1 decimal place is perfect (e.g., 145.7 MPa, not 145.67893 MPa).

---

## ✅ **WHAT I RECOMMEND:**

**Tomorrow morning:**
1. Run FEA for Load Case 1 only (seated pedaling)
2. Use **Option 3** - Just tell me 3 numbers:
   - Max stress
   - Max displacement  
   - Min safety factor
3. I'll create the JSON instantly
4. You see it working on the website!
5. Then run other load cases when you have time

**Start small, iterate fast!** 🚀

---

## 💡 **PRO TIP:**

Don't worry about perfection! Even if you just give me:
```
"Max stress was about 150 MPa"
"Displacement was like 2.5 mm"
"Safety factor was 4.2"
```

I can work with that and create a complete, professional JSON file!

**The goal is to get YOUR data in there, not to be perfect!** ✨
