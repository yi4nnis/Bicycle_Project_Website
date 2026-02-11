// BikeFrame Designer Pro - Main Application Logic

// Optimal ranges based on research (mean and standard deviation for bell curves)
const OPTIMAL_RANGES = {
    mass: {
        min: 750,
        max: 1300,
        optimal: { mean: 950, stdDev: 75 },
        unit: 'g'
    },
    compliance: {
        min: 4.0,
        max: 10.0,
        optimal: { mean: 6.75, stdDev: 0.625 },
        unit: 'mm/kN'
    },
    stiffness: {
        min: 60,
        max: 120,
        optimal: { mean: 87.5, stdDev: 7.5 },
        unit: 'N/mm'
    },
    safety: {
        min: 1.5,
        max: 3.0,
        optimal: { mean: 2.1, stdDev: 0.2 },
        unit: ''
    }
};

// Reference frame values (Cannondale)
const REFERENCE_FRAME = {
    mass: 950,
    compliance: 6.5,
    stiffness: 85,
    safety: 2.1
};

// Current design state
let currentDesign = { ...REFERENCE_FRAME };

// Chart instances
let charts = {};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initializeControls();
    initializeCharts();
    updateAllVisuals();
    attachEventListeners();
});

// Initialize slider controls
function initializeControls() {
    const controls = ['mass', 'compliance', 'stiffness', 'safety'];
    
    controls.forEach(param => {
        const slider = document.getElementById(param);
        const valueDisplay = document.getElementById(`${param}Value`);
        
        slider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            currentDesign[param] = value;
            
            // Update display
            const unit = OPTIMAL_RANGES[param].unit;
            valueDisplay.textContent = value.toFixed(param === 'mass' || param === 'stiffness' ? 0 : 1);
            
            // Update visual feedback
            updateQualityIndicator(param, value);
            updateAllVisuals();
        });
    });
}

// Calculate quality score (0-100) based on how close to optimal
function calculateQuality(param, value) {
    const { mean, stdDev } = OPTIMAL_RANGES[param].optimal;
    
    // Calculate z-score
    const zScore = Math.abs((value - mean) / stdDev);
    
    // Convert to quality score (within 2 std devs = high quality)
    let quality = 100 - (zScore * 25);
    quality = Math.max(0, Math.min(100, quality));
    
    return quality;
}

// Update quality indicator bar
function updateQualityIndicator(param, value) {
    const quality = calculateQuality(param, value);
    const indicator = document.getElementById(`${param}Quality`);
    const bar = indicator.querySelector('.quality-bar');
    
    bar.style.width = `${quality}%`;
    
    // Color based on quality
    if (quality >= 80) {
        bar.style.background = 'var(--success-color)';
    } else if (quality >= 60) {
        bar.style.background = 'var(--warning-color)';
    } else {
        bar.style.background = 'var(--danger-color)';
    }
}

// Update all visual elements
function updateAllVisuals() {
    updateOverallRating();
    updateFrameVisualization();
    updateCharts();
    updateSpecifications();
    updateDesignFeedback();
}

// Calculate overall rating
function updateOverallRating() {
    const qualities = ['mass', 'compliance', 'stiffness', 'safety'].map(param => 
        calculateQuality(param, currentDesign[param])
    );
    
    const average = qualities.reduce((a, b) => a + b, 0) / qualities.length;
    const rating = document.getElementById('overallRating');
    
    let grade, color;
    if (average >= 90) {
        grade = 'A+';
        color = '#4caf50';
    } else if (average >= 80) {
        grade = 'A';
        color = '#66bb6a';
    } else if (average >= 70) {
        grade = 'B+';
        color = '#9ccc65';
    } else if (average >= 60) {
        grade = 'B';
        color = '#ffca28';
    } else if (average >= 50) {
        grade = 'C';
        color = '#ff9800';
    } else {
        grade = 'D';
        color = '#f44336';
    }
    
    rating.textContent = grade;
    rating.style.color = color;
}

// Update frame visualization (adjust visual properties based on parameters)
function updateFrameVisualization() {
    const svg = document.getElementById('frameSVG');
    const downTube = document.getElementById('downTube');
    const topTube = document.getElementById('topTube');
    const seatTube = document.getElementById('seatTube');
    const headTube = document.getElementById('headTube');
    const chainstayTop = document.getElementById('chainstayTop');
    const seatstayLeft = document.getElementById('seatstayLeft');
    
    // Adjust stroke width based on mass (lighter = thinner tubes, heavier = thicker)
    const massRatio = currentDesign.mass / REFERENCE_FRAME.mass;
    const massMultiplier = 0.7 + (massRatio * 0.6); // Range from 0.7x to 1.3x
    
    downTube.setAttribute('stroke-width', 18 * massMultiplier);
    topTube.setAttribute('stroke-width', 14 * massMultiplier);
    seatTube.setAttribute('stroke-width', 16 * massMultiplier);
    headTube.setAttribute('stroke-width', 18 * massMultiplier);
    chainstayTop.setAttribute('stroke-width', 12 * massMultiplier);
    seatstayLeft.setAttribute('stroke-width', 11 * massMultiplier);
    
    // Adjust frame color based on safety factor
    // Higher safety = darker (more material), lower safety = lighter
    const safetyRatio = currentDesign.safety / REFERENCE_FRAME.safety;
    const brightness = Math.max(0.6, Math.min(1.2, 1.0 / safetyRatio));
    svg.style.filter = `brightness(${brightness})`;
    
    // Add subtle flex indicator based on compliance
    // Higher compliance = slightly more "visual softness"
    const complianceRatio = currentDesign.compliance / REFERENCE_FRAME.compliance;
    if (complianceRatio > 1.15) {
        svg.style.transform = 'scale(1.01)';
    } else if (complianceRatio < 0.85) {
        svg.style.transform = 'scale(0.99)';
    } else {
        svg.style.transform = 'scale(1.0)';
    }
    
    // Add visual feedback for stiffness with subtle saturation
    const stiffnessRatio = currentDesign.stiffness / REFERENCE_FRAME.stiffness;
    if (stiffnessRatio > 1.1) {
        // High stiffness - add slight blue tint for "rigidity"
        svg.style.filter = `brightness(${brightness}) saturate(1.1) hue-rotate(5deg)`;
    } else if (stiffnessRatio < 0.9) {
        // Lower stiffness - neutral
        svg.style.filter = `brightness(${brightness}) saturate(0.95)`;
    }
}

// Normal distribution (bell curve) calculation
function normalDistribution(x, mean, stdDev) {
    const coefficient = 1 / (stdDev * Math.sqrt(2 * Math.PI));
    const exponent = -Math.pow(x - mean, 2) / (2 * Math.pow(stdDev, 2));
    return coefficient * Math.exp(exponent);
}

// Generate bell curve data
function generateBellCurveData(param) {
    const { min, max, optimal } = OPTIMAL_RANGES[param];
    const { mean, stdDev } = optimal;
    
    const points = 100;
    const step = (max - min) / points;
    const data = [];
    
    for (let i = 0; i <= points; i++) {
        const x = min + (step * i);
        const y = normalDistribution(x, mean, stdDev);
        data.push({ x: x, y: y });
    }
    
    return data;
}

// Initialize all charts
function initializeCharts() {
    const params = ['mass', 'compliance', 'stiffness', 'safety'];
    
    params.forEach(param => {
        const ctx = document.getElementById(`${param}Chart`).getContext('2d');
        const bellCurveData = generateBellCurveData(param);
        
        charts[param] = new Chart(ctx, {
            type: 'line',
            data: {
                datasets: [
                    {
                        label: 'Industry Distribution',
                        data: bellCurveData,
                        borderColor: 'rgba(0, 163, 224, 0.8)',
                        backgroundColor: 'rgba(0, 163, 224, 0.1)',
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: 'Your Design',
                        data: [
                            { x: currentDesign[param], y: 0 },
                            { 
                                x: currentDesign[param], 
                                y: normalDistribution(
                                    currentDesign[param], 
                                    OPTIMAL_RANGES[param].optimal.mean, 
                                    OPTIMAL_RANGES[param].optimal.stdDev
                                )
                            }
                        ],
                        borderColor: 'rgba(255, 107, 53, 1)',
                        backgroundColor: 'rgba(255, 107, 53, 0.2)',
                        borderWidth: 3,
                        pointRadius: 5,
                        pointBackgroundColor: 'rgba(255, 107, 53, 1)'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    x: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: `${param.charAt(0).toUpperCase() + param.slice(1)} (${OPTIMAL_RANGES[param].unit})`
                        },
                        min: OPTIMAL_RANGES[param].min,
                        max: OPTIMAL_RANGES[param].max
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Probability Density'
                        },
                        beginAtZero: true
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        enabled: true
                    }
                }
            }
        });
    });
}

// Update charts with current design
function updateCharts() {
    const params = ['mass', 'compliance', 'stiffness', 'safety'];
    
    params.forEach(param => {
        const value = currentDesign[param];
        const { mean, stdDev } = OPTIMAL_RANGES[param].optimal;
        
        // Update marker position
        charts[param].data.datasets[1].data = [
            { x: value, y: 0 },
            { x: value, y: normalDistribution(value, mean, stdDev) }
        ];
        
        charts[param].update('none');
        
        // Update position text
        const percentile = calculatePercentile(param, value);
        const positionText = document.getElementById(`${param}Position`);
        positionText.textContent = `${percentile.toFixed(0)}th percentile`;
        
        if (percentile >= 40 && percentile <= 60) {
            positionText.style.color = 'var(--success-color)';
        } else if (percentile >= 25 && percentile <= 75) {
            positionText.style.color = 'var(--warning-color)';
        } else {
            positionText.style.color = 'var(--danger-color)';
        }
    });
}

// Calculate percentile
function calculatePercentile(param, value) {
    const { mean, stdDev } = OPTIMAL_RANGES[param].optimal;
    const zScore = (value - mean) / stdDev;
    
    // Approximate percentile from z-score
    const percentile = 50 * (1 + erf(zScore / Math.sqrt(2)));
    return Math.max(0, Math.min(100, percentile));
}

// Error function approximation
function erf(x) {
    const sign = (x >= 0) ? 1 : -1;
    x = Math.abs(x);
    
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const p = 0.3275911;
    
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    
    return sign * y;
}

// Update specifications table
function updateSpecifications() {
    // Update geometry based on parameters
    const baseSeatTube = 490;
    const baseTopTube = 525;
    const baseChainstay = 410;
    const baseHeadAngle = 74.5;
    
    // Adjust geometry based on compliance and stiffness
    const complianceRatio = currentDesign.compliance / REFERENCE_FRAME.compliance;
    const stiffnessRatio = currentDesign.stiffness / REFERENCE_FRAME.stiffness;
    
    const seatTube = Math.round(baseSeatTube * (1 + (complianceRatio - 1) * 0.02));
    const topTube = Math.round(baseTopTube * (1 + (stiffnessRatio - 1) * 0.01));
    const headAngle = (baseHeadAngle * stiffnessRatio).toFixed(1);
    const chainstay = Math.round(baseChainstay * (1 + (complianceRatio - 1) * 0.01));
    
    document.getElementById('seatTubeLength').textContent = `${seatTube} mm`;
    document.getElementById('topTubeLength').textContent = `${topTube} mm`;
    document.getElementById('headTubeAngle').textContent = `${headAngle}°`;
    document.getElementById('chainstayLength').textContent = `${chainstay} mm`;
    
    // Update material recommendation
    let material = 'Carbon Fiber';
    if (currentDesign.mass > 1100) {
        material = 'Aluminum Alloy';
    } else if (currentDesign.safety > 2.5) {
        material = 'Steel (High Safety)';
    }
    document.getElementById('material').textContent = material;
    
    // Calculate max stress based on safety factor
    const assumedYieldStrength = 600; // MPa for carbon fiber
    const maxStress = (assumedYieldStrength / currentDesign.safety).toFixed(0);
    document.getElementById('maxStress').textContent = `${maxStress} MPa`;
    
    // Performance ratings
    const weightCategory = currentDesign.mass < 900 ? 'Ultra-Light' : 
                          currentDesign.mass < 1000 ? 'Light' : 
                          currentDesign.mass < 1100 ? 'Standard' : 'Heavy-Duty';
    document.getElementById('weightCategory').textContent = weightCategory;
    
    const comfortRating = currentDesign.compliance > 7.0 ? 'Excellent' :
                         currentDesign.compliance > 6.0 ? 'Good' :
                         currentDesign.compliance > 5.0 ? 'Moderate' : 'Stiff';
    document.getElementById('comfortRating').textContent = comfortRating;
    
    const stiffnessRating = currentDesign.stiffness > 90 ? 'Very High' :
                           currentDesign.stiffness > 80 ? 'High' :
                           currentDesign.stiffness > 70 ? 'Moderate' : 'Low';
    document.getElementById('stiffnessRating').textContent = stiffnessRating;
    
    const qualities = ['mass', 'compliance', 'stiffness', 'safety'].map(param => 
        calculateQuality(param, currentDesign[param])
    );
    const avgQuality = qualities.reduce((a, b) => a + b, 0) / qualities.length;
    const overallGrade = avgQuality >= 90 ? 'A+' :
                        avgQuality >= 80 ? 'A' :
                        avgQuality >= 70 ? 'B+' :
                        avgQuality >= 60 ? 'B' : 'C';
    document.getElementById('overallGrade').textContent = overallGrade;
    
    // Comparison to reference
    const massDelta = currentDesign.mass - REFERENCE_FRAME.mass;
    const complianceDelta = currentDesign.compliance - REFERENCE_FRAME.compliance;
    const stiffnessDelta = currentDesign.stiffness - REFERENCE_FRAME.stiffness;
    const safetyDelta = currentDesign.safety - REFERENCE_FRAME.safety;
    
    document.getElementById('massDelta').textContent = 
        `${massDelta > 0 ? '+' : ''}${massDelta.toFixed(0)}g`;
    document.getElementById('complianceDelta').textContent = 
        `${complianceDelta > 0 ? '+' : ''}${complianceDelta.toFixed(1)} mm/kN`;
    document.getElementById('stiffnessDelta').textContent = 
        `${stiffnessDelta > 0 ? '+' : ''}${stiffnessDelta.toFixed(0)} N/mm`;
    document.getElementById('safetyDelta').textContent = 
        `${safetyDelta > 0 ? '+' : ''}${safetyDelta.toFixed(1)}`;
}

// Update design feedback
function updateDesignFeedback() {
    const feedbackList = document.getElementById('feedbackList');
    const feedbackBox = document.getElementById('designFeedback');
    const feedback = [];
    
    // Analyze each parameter
    const massQuality = calculateQuality('mass', currentDesign.mass);
    const complianceQuality = calculateQuality('compliance', currentDesign.compliance);
    const stiffnessQuality = calculateQuality('stiffness', currentDesign.stiffness);
    const safetyQuality = calculateQuality('safety', currentDesign.safety);
    
    // Mass feedback
    if (massQuality >= 80) {
        feedback.push('Excellent mass - well optimized for performance');
    } else if (currentDesign.mass > 1100) {
        feedback.push('Consider reducing mass for better acceleration and climbing');
    } else if (currentDesign.mass < 850) {
        feedback.push('Very light frame - ensure structural integrity is maintained');
    }
    
    // Compliance feedback
    if (complianceQuality >= 80) {
        feedback.push('Optimal vertical compliance for road comfort');
    } else if (currentDesign.compliance < 5.5) {
        feedback.push('Low compliance may result in harsh ride quality');
    } else if (currentDesign.compliance > 8.0) {
        feedback.push('High compliance - may sacrifice power transfer efficiency');
    }
    
    // Stiffness feedback
    if (stiffnessQuality >= 80) {
        feedback.push('Excellent lateral stiffness for power transfer');
    } else if (currentDesign.stiffness < 75) {
        feedback.push('Consider increasing stiffness for better handling response');
    } else if (currentDesign.stiffness > 100) {
        feedback.push('Very high stiffness - may create harsh ride characteristics');
    }
    
    // Safety feedback
    if (safetyQuality >= 80) {
        feedback.push('Ideal safety factor for road racing applications');
    } else if (currentDesign.safety < 1.8) {
        feedback.push('WARNING: Safety factor below recommended minimum - increase for reliability');
    } else if (currentDesign.safety > 2.5) {
        feedback.push('High safety factor adds unnecessary weight - consider optimizing');
    }
    
    // Overall assessment
    const avgQuality = (massQuality + complianceQuality + stiffnessQuality + safetyQuality) / 4;
    if (avgQuality >= 85) {
        feedback.push('🏆 Exceptional design - near-optimal across all parameters');
        feedbackBox.classList.add('feedback-good');
    } else {
        feedbackBox.classList.remove('feedback-good');
    }
    
    // Update UI
    feedbackList.innerHTML = feedback.map(f => `<li>${f}</li>`).join('');
}

// Attach event listeners for buttons
function attachEventListeners() {
    // Analyze button
    document.getElementById('analyzeBtn').addEventListener('click', () => {
        // Scroll to analytics
        document.getElementById('analytics').scrollIntoView({ behavior: 'smooth' });
        
        // Highlight charts briefly
        document.querySelectorAll('.chart-container').forEach(container => {
            container.style.border = '3px solid var(--primary-color)';
            setTimeout(() => {
                container.style.border = 'none';
            }, 2000);
        });
    });
    
    // Reset button
    document.getElementById('resetBtn').addEventListener('click', () => {
        resetToReference();
    });
    
    // Export button
    document.getElementById('exportBtn').addEventListener('click', () => {
        exportSpecifications();
    });
}

// Reset to reference frame
function resetToReference() {
    currentDesign = { ...REFERENCE_FRAME };
    
    // Update sliders
    document.getElementById('mass').value = REFERENCE_FRAME.mass;
    document.getElementById('compliance').value = REFERENCE_FRAME.compliance;
    document.getElementById('stiffness').value = REFERENCE_FRAME.stiffness;
    document.getElementById('safety').value = REFERENCE_FRAME.safety;
    
    // Update displays
    document.getElementById('massValue').textContent = REFERENCE_FRAME.mass;
    document.getElementById('complianceValue').textContent = REFERENCE_FRAME.compliance.toFixed(1);
    document.getElementById('stiffnessValue').textContent = REFERENCE_FRAME.stiffness;
    document.getElementById('safetyValue').textContent = REFERENCE_FRAME.safety.toFixed(1);
    
    // Update all visuals
    updateQualityIndicator('mass', REFERENCE_FRAME.mass);
    updateQualityIndicator('compliance', REFERENCE_FRAME.compliance);
    updateQualityIndicator('stiffness', REFERENCE_FRAME.stiffness);
    updateQualityIndicator('safety', REFERENCE_FRAME.safety);
    updateAllVisuals();
}

// Export specifications
function exportSpecifications() {
    const specs = {
        design_parameters: {
            mass: `${currentDesign.mass}g`,
            vertical_compliance: `${currentDesign.compliance} mm/kN`,
            horizontal_stiffness: `${currentDesign.stiffness} N/mm`,
            safety_factor: currentDesign.safety
        },
        geometry: {
            seat_tube: document.getElementById('seatTubeLength').textContent,
            top_tube: document.getElementById('topTubeLength').textContent,
            head_angle: document.getElementById('headTubeAngle').textContent,
            chainstay: document.getElementById('chainstayLength').textContent
        },
        material: document.getElementById('material').textContent,
        performance: {
            weight_category: document.getElementById('weightCategory').textContent,
            comfort_rating: document.getElementById('comfortRating').textContent,
            stiffness_rating: document.getElementById('stiffnessRating').textContent,
            overall_grade: document.getElementById('overallGrade').textContent
        },
        comparison_to_cannondale: {
            mass_delta: document.getElementById('massDelta').textContent,
            compliance_delta: document.getElementById('complianceDelta').textContent,
            stiffness_delta: document.getElementById('stiffnessDelta').textContent,
            safety_delta: document.getElementById('safetyDelta').textContent
        },
        timestamp: new Date().toISOString()
    };
    
    // Create downloadable JSON
    const dataStr = JSON.stringify(specs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `bike-frame-design-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Visual feedback
    const btn = document.getElementById('exportBtn');
    const originalText = btn.textContent;
    btn.textContent = '✓ Exported!';
    btn.style.background = 'var(--success-color)';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 2000);
}

// Smooth scroll for navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});
