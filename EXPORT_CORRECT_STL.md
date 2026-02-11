# 🎯 Export Correct STL from SolidWorks Assembly

## Quick Steps:

1. **Open your CAAD Optimo assembly in SolidWorks**
   - The file you exported as `caad_optimo_assembly.step`

2. **File → Save As**

3. **Change "Save as type" to: STL (*.stl)**

4. **Click "Options" button**
   - Output as: **Binary**
   - Resolution: **Fine**  
   - Units: **Millimeters**
   - ✅ Check: "Save all components as one file"

5. **Save to Desktop as:**
   ```
   caad_optimo_assembly.stl
   ```

6. **After saving, copy to project:**

   **Using Finder:**
   - Drag file from Desktop
   - Drop into: `/Users/yiannisshamtani/Bicycleproject_website/models/3d/`

   **Or using Terminal:**
   ```bash
   cp ~/Desktop/caad_optimo_assembly.stl /Users/yiannisshamtani/Bicycleproject_website/models/3d/bike_frame.stl
   ```

7. **Refresh your browser**
   - Go to: http://localhost:8001/test_3d.html
   - Your assembly should now render!

---

## Expected File Size:
- Small assembly: 500 KB - 2 MB
- Detailed assembly: 2 MB - 10 MB  
- Very detailed: 10 MB - 50 MB

---

## Alternative: Which STEP File to Use?

If you're not sure which one is correct, tell me:

- **What does your assembly include?**
  - Just the frame tubes?
  - Frame + fork?
  - Frame + fork + bottom bracket?
  - Everything?

- **Which file should I try first?**
  - `caad_optimo_assembly.step` (31 MB) ← Probably this one?
  - `bicycle_frame_detailed.step` (585 KB)
  - `bike_frame_only.step` (135 KB)

I can also try converting one of these STEP files online if you don't have SolidWorks open right now.
