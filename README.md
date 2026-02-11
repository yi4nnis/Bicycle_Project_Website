# BikeFrame Designer Pro

## Professional Road Bike Frame Design Platform
*In Partnership with Cannondale*

---

## Overview

BikeFrame Designer Pro is an advanced MVP web application designed for bicycle manufacturers to optimize road bike frame designs using data-driven parameters. The platform leverages research-based optimal ranges and bell curve distributions to help engineers create high-performance frames.

## Key Features

### 🎯 Parametric Design Interface
- **Frame Mass**: Optimize weight (750-1300g range, optimal: 900-1000g)
- **Vertical Compliance**: Balance comfort and performance (4.0-10.0 mm/kN, optimal: 6.0-7.5 mm/kN)
- **Horizontal Stiffness**: Maximize power transfer (60-120 N/mm, optimal: 80-95 N/mm)
- **Safety Factor**: Ensure structural integrity (1.5-3.0, optimal: 1.9-2.3)

### 📊 Bell Curve Analytics
Real-time distribution analysis showing where your design falls within industry standards:
- Interactive charts for each parameter
- Percentile calculations
- Visual indicators for optimal ranges
- Normal distribution modeling based on research

### 🚴 Live Frame Visualization
- Dynamic SVG-based frame rendering
- Visual feedback based on design parameters
- Real-time performance rating (A+ to D grading)
- Cannondale reference frame comparison

### 🔬 Technical Specifications
Automatically calculated based on your parameters:
- Frame geometry (seat tube, top tube, head angle, chainstay)
- Material recommendations
- Stress calculations
- Performance metrics
- Delta comparison to reference frame

### 💡 Intelligent Design Feedback
- Real-time assessment of design quality
- Specific recommendations for optimization
- Warning system for unsafe or suboptimal values
- Overall design grade calculation

### 📤 Export Functionality
Export complete design specifications as JSON including:
- All design parameters
- Calculated geometry
- Material recommendations
- Performance ratings
- Comparison metrics
- Timestamp

---

## Research Foundation

This tool is based on peer-reviewed research and industry standards:

### Literature Sources
1. **Parametric FEA Studies**: Optimal geometry analysis for road bike frames
2. **Industry Standards**: Safety factors (1.67-2.22 minimum for aluminum frames)
3. **Performance Research**: 
   - Smaller frames (490mm seat tube) show superior vertical compliance and lateral stiffness
   - Shorter top tubes (525mm) and larger head angles (74.5°) increase lateral stiffness
   - Optimized designs achieve 13% improvement in vertical displacement and 15% decrease in lateral displacement

### Optimal Ranges (Bell Curve Parameters)

| Parameter | Mean | Std Dev | Range |
|-----------|------|---------|-------|
| Mass | 950g | 75g | 750-1300g |
| Vertical Compliance | 6.75 mm/kN | 0.625 mm/kN | 4.0-10.0 mm/kN |
| Horizontal Stiffness | 87.5 N/mm | 7.5 N/mm | 60-120 N/mm |
| Safety Factor | 2.1 | 0.2 | 1.5-3.0 |

---

## Technology Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Visualization**: Chart.js for bell curve distributions
- **Graphics**: SVG for frame rendering
- **Design**: Responsive, mobile-friendly layout
- **No Dependencies**: Runs entirely in browser (except Chart.js CDN)

---

## Getting Started

### Installation

1. Clone or download this repository
2. No build process required - pure HTML/CSS/JS

### Running the Application

Simply open `index.html` in a modern web browser:

```bash
# Using Python's built-in server (recommended)
python3 -m http.server 8000

# Or using Node.js http-server
npx http-server

# Or simply open the file
open index.html
```

Then navigate to `http://localhost:8000` in your browser.

### Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

---

## Usage Guide

### 1. Adjust Design Parameters
Use the sliders in the right panel to modify:
- Frame mass
- Vertical compliance
- Horizontal stiffness
- Safety factor

### 2. Monitor Real-Time Feedback
- Quality indicators show parameter optimization (green = optimal)
- Overall rating displays in top-right of frame visualization
- Design feedback panel provides specific recommendations

### 3. Analyze Distribution
Click "Analyze Design" to jump to analytics section showing:
- Your design position on bell curves
- Percentile rankings
- Comparison to industry distribution

### 4. Review Specifications
Scroll to specifications section to see:
- Calculated frame geometry
- Material recommendations
- Performance metrics
- Comparison to Cannondale reference frame

### 5. Export Design
Click "Export Specifications" to download a JSON file with complete design data.

---

## Cannondale Reference Frame

The platform uses a Cannondale reference frame as baseline:
- **Mass**: 950g
- **Vertical Compliance**: 6.5 mm/kN
- **Horizontal Stiffness**: 85 N/mm
- **Safety Factor**: 2.1

This represents a high-performance road racing frame optimized for the parameters studied in the research literature.

---

## Design Philosophy

### Trade-offs Considered

1. **Mass vs. Strength**: Lighter frames require careful safety factor management
2. **Compliance vs. Stiffness**: Comfort (vertical compliance) must be balanced with power transfer (horizontal stiffness)
3. **Performance vs. Durability**: Racing optimization vs. long-term reliability

### Optimal Design Strategy

The tool helps manufacturers find the "sweet spot" by:
- Visualizing parameter distributions
- Calculating quality scores based on distance from optimal mean
- Providing actionable feedback
- Comparing to proven reference designs

---

## Future Enhancements (Post-MVP)

- [ ] Full FEA simulation integration
- [ ] 3D frame visualization
- [ ] Material database with specific properties
- [ ] Custom geometry input
- [ ] Multiple bike type support (TT, gravel, etc.)
- [ ] User authentication and design saving
- [ ] Collaboration features
- [ ] Advanced stress analysis
- [ ] Manufacturing cost estimation
- [ ] Real-world testing data integration

---

## Technical Details

### Quality Score Calculation

Quality is calculated using z-score methodology:

```javascript
zScore = |value - mean| / stdDev
quality = 100 - (zScore × 25)
quality = clamp(quality, 0, 100)
```

Designs within 2 standard deviations of the mean achieve high quality scores (>50).

### Percentile Calculation

Uses error function (erf) approximation to convert z-scores to percentiles:

```javascript
percentile = 50 × (1 + erf(zScore / √2))
```

### Overall Rating

Average of all four parameter quality scores, mapped to letter grades:
- A+: 90-100
- A: 80-89
- B+: 70-79
- B: 60-69
- C: 50-59
- D: <50

---

## Contributing

This is a proprietary MVP for bicycle manufacturers. For partnership inquiries or feature requests, please contact the development team.

---

## License

© 2026 BikeFrame Designer Pro. All rights reserved.
Developed in partnership with Cannondale.

---

## Research Citations

Based on methodologies from:
- Parametric Finite Element Analysis of Bicycle Frame Geometries (ScienceDirect)
- The Design Process of an Optimized Road Racing Bicycle Frame (MDPI)
- FEA structural analysis research (Sheldon Brown, Peterson & Londry)
- Loads, Stresses, and Deflections in Bicycle Frames (ResearchGate)

---

## Support

For technical support or questions about the platform, please refer to the design feedback panel or consult the research documentation.

---

**Built for Engineers, By Engineers** 🚴⚙️
