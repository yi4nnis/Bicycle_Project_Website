# Quick Start Guide
## BikeFrame Designer Pro

### Getting Started in 3 Steps

#### 1. Start the Server
```bash
cd /Users/yiannisshamtani/Bicycleproject_website
python3 -m http.server 8000
```

Or if you have npm:
```bash
npm start
```

#### 2. Open in Browser
Navigate to: `http://localhost:8000`

#### 3. Start Designing!

---

## Using the Platform

### Adjust Parameters
Use the sliders in the **Frame Parameters** panel to adjust:
- **Frame Mass** (750-1300g) - Target weight for your frame
- **Vertical Compliance** (4.0-10.0 mm/kN) - Comfort/vibration absorption
- **Horizontal Stiffness** (60-120 N/mm) - Power transfer efficiency  
- **Safety Factor** (1.5-3.0) - Structural safety margin

### Real-Time Feedback
- **Quality Indicators**: Colored bars below each slider show optimization level
  - Green = Optimal range
  - Orange = Acceptable
  - Red = Suboptimal
- **Overall Rating**: Top-right badge shows A+ to D grade
- **Design Feedback**: Yellow panel provides specific recommendations

### Analyze Your Design
Click **"Analyze Design"** to jump to bell curve analytics showing:
- Where your design falls in industry distribution
- Percentile ranking for each parameter
- Visual comparison to optimal ranges

### View Specifications
Scroll to see automatically calculated:
- **Frame Geometry**: Seat tube, top tube, head angle, chainstay lengths
- **Material Properties**: Recommended materials and stress calculations
- **Performance Metrics**: Weight category, comfort rating, stiffness rating
- **Comparison**: Delta values vs. Cannondale reference frame

### Export Your Design
Click **"Export Specifications"** to download a JSON file with:
- All design parameters
- Calculated geometry
- Material recommendations
- Performance ratings
- Timestamp

### Reset to Reference
Click **"Reset to Reference"** to return to Cannondale baseline values.

---

## Understanding the Cannondale Reference Frame

Your baseline reference frame specifications:
- **Mass**: 950g (optimal for road racing)
- **Vertical Compliance**: 6.5 mm/kN (balanced comfort)
- **Horizontal Stiffness**: 85 N/mm (excellent power transfer)
- **Safety Factor**: 2.1 (safe and reliable)

This represents a professionally optimized road bike frame based on FEA modeling and industry research.

---

## Key Features

### ✅ Research-Based Optimal Ranges
All parameters use bell curve distributions based on:
- Parametric FEA studies
- Industry standards (safety factors 1.67-2.22 minimum)
- Professional racing frame analysis
- Peer-reviewed literature

### ✅ Real-Time Calculations
The platform instantly calculates:
- Frame geometry adjustments
- Material recommendations
- Max stress values
- Performance ratings
- Quality scores

### ✅ Professional B2B Interface
Designed for bicycle manufacturers with:
- Clean, modern design
- Intuitive controls
- Data-driven feedback
- Export functionality

---

## Tips for Optimal Design

1. **Start with Reference**: Begin at Cannondale baseline and adjust incrementally
2. **Watch the Percentiles**: Aim for 40th-60th percentile (green) on analytics
3. **Balance Trade-offs**: 
   - Lower mass requires careful safety factor management
   - Higher compliance may reduce stiffness
   - Optimize for your specific use case
4. **Check Feedback**: Read the design feedback panel for specific recommendations
5. **Export Iterations**: Save multiple designs to compare offline

---

## Troubleshooting

**Charts not displaying?**
- Ensure internet connection (Chart.js loads from CDN)
- Try refreshing the page
- Check browser console for errors

**Sliders not responding?**
- Refresh the page
- Ensure JavaScript is enabled
- Try a different browser

**Export not working?**
- Check browser allows downloads
- Ensure popup blocker isn't interfering

---

## Browser Requirements

- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Internet connection (for Chart.js CDN)
- Recommended resolution: 1280x720 or higher

---

## Support

For questions about the platform or bicycle frame design, refer to:
- `README.md` for detailed documentation
- Design feedback panel for real-time guidance
- Research citations in footer

---

**Ready to Design?** 🚴

Start the server and open `http://localhost:8000` to begin optimizing your road bike frame!
