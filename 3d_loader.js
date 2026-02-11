/**
 * 3D CAAD Optimo Frame Loader
 * Ready for SolidWorks STEP/STL import
 * 
 * Features:
 * - Parametric dimension control
 * - Material visualization
 * - FEA stress visualization
 * - Real-time geometry updates
 */

// Three.js setup (will be initialized when user provides model)
class CAADFrameLoader {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.frameModel = null;
        this.controls = null;
    }

    /**
     * Initialize Three.js scene
     */
    async init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xf8f9fa);

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            45,
            this.container.clientWidth / this.container.clientHeight,
            0.1,
            1000
        );
        this.camera.position.set(100, 50, 100);
        this.camera.lookAt(0, 0, 0);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight1.position.set(50, 50, 50);
        dirLight1.castShadow = true;
        this.scene.add(dirLight1);

        const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
        dirLight2.position.set(-50, 30, -50);
        this.scene.add(dirLight2);

        // Grid helper (for reference)
        const gridHelper = new THREE.GridHelper(200, 20, 0xcccccc, 0xeeeeee);
        this.scene.add(gridHelper);

        // OrbitControls (requires THREE.OrbitControls)
        // Will be added when Three.js is loaded
        console.log('3D Scene initialized. Ready for model import.');

        this.animate();
    }

    /**
     * Load STEP file (converted to GLTF/GLB)
     * 
     * SolidWorks Export Process:
     * 1. Export assembly as STEP (.step)
     * 2. Convert STEP to GLTF using online converter or CAD Assistant
     * 3. Place .gltf/.glb in models/3d/
     */
    async loadSTEP(filepath) {
        // Requires GLTFLoader from Three.js
        const loader = new THREE.GLTFLoader();
        
        try {
            const gltf = await loader.loadAsync(filepath);
            this.frameModel = gltf.scene;
            
            // Center the model
            const box = new THREE.Box3().setFromObject(this.frameModel);
            const center = box.getCenter(new THREE.Vector3());
            this.frameModel.position.sub(center);
            
            // Apply default material
            this.applyMaterial('carbon_mid');
            
            this.scene.add(this.frameModel);
            console.log('CAAD Optimo frame loaded successfully!');
            
            // Auto-fit camera
            this.fitCameraToModel();
            
        } catch (error) {
            console.error('Error loading STEP/GLTF file:', error);
            alert('Could not load 3D model. Ensure file is in GLTF format.');
        }
    }

    /**
     * Load STL file (direct from SolidWorks)
     */
    async loadSTL(filepath) {
        const loader = new THREE.STLLoader();
        
        try {
            const geometry = await loader.loadAsync(filepath);
            
            // Create material
            const material = new THREE.MeshPhongMaterial({
                color: 0x222222,
                specular: 0x111111,
                shininess: 200
            });
            
            this.frameModel = new THREE.Mesh(geometry, material);
            
            // Center the model
            geometry.computeBoundingBox();
            const center = geometry.boundingBox.getCenter(new THREE.Vector3());
            this.frameModel.position.sub(center);
            
            this.scene.add(this.frameModel);
            console.log('CAAD Optimo frame (STL) loaded successfully!');
            
            this.fitCameraToModel();
            
        } catch (error) {
            console.error('Error loading STL file:', error);
            alert('Could not load STL model. Check file path.');
        }
    }

    /**
     * Apply material visualization
     */
    applyMaterial(materialType) {
        if (!this.frameModel) return;

        const materials = {
            carbon_high: { color: 0x1a1a1a, metalness: 0.8, roughness: 0.2 },
            carbon_mid: { color: 0x222222, metalness: 0.7, roughness: 0.3 },
            aluminum_6061: { color: 0xcccccc, metalness: 0.9, roughness: 0.1 },
            aluminum_7075: { color: 0xaaaaaa, metalness: 0.95, roughness: 0.05 }
        };

        const mat = materials[materialType] || materials.carbon_mid;
        
        this.frameModel.traverse((child) => {
            if (child.isMesh) {
                child.material = new THREE.MeshStandardMaterial({
                    color: mat.color,
                    metalness: mat.metalness,
                    roughness: mat.roughness
                });
            }
        });
    }

    /**
     * Update geometry based on dimension changes
     * 
     * This requires parametric model from SolidWorks API
     * or pre-generated variants
     */
    updateGeometry(dimension, value) {
        console.log(`Updating ${dimension} to ${value}`);
        
        // Method 1: Load pre-computed variants
        // Load different .gltf files for major dimension changes
        
        // Method 2: Apply transforms (limited)
        if (dimension === 'A' && this.frameModel) {
            // Scale seat tube length
            // This is simplified - real parametric updates need CAD API
            const scaleFactor = value / 51; // Relative to 51cm base
            // Apply selective scaling...
        }
        
        // Method 3: Real-time via SolidWorks API (advanced)
        // Requires backend connection to SolidWorks
    }

    /**
     * Visualize FEA stress results
     */
    visualizeFEA(stressData) {
        if (!this.frameModel) return;

        // Apply color gradient based on stress values
        // Red = high stress, Blue = low stress
        
        this.frameModel.traverse((child) => {
            if (child.isMesh) {
                // This requires vertex-level stress data from FEA
                // For now, apply uniform color based on max stress
                const maxStress = Math.max(...Object.values(stressData));
                const stressRatio = maxStress / 600; // Normalize to 600 MPa
                
                const color = new THREE.Color();
                color.setHSL(0.7 - (stressRatio * 0.7), 1.0, 0.5); // Blue to red
                
                child.material.color = color;
            }
        });
    }

    /**
     * Auto-fit camera to model
     */
    fitCameraToModel() {
        if (!this.frameModel) return;

        const box = new THREE.Box3().setFromObject(this.frameModel);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        
        const fov = this.camera.fov * (Math.PI / 180);
        let cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2));
        
        cameraZ *= 1.5; // Add some padding
        
        this.camera.position.set(cameraZ, cameraZ * 0.5, cameraZ);
        this.camera.lookAt(0, 0, 0);
    }

    /**
     * Animation loop
     */
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Rotate slowly for demo (can be disabled)
        if (this.frameModel) {
            this.frameModel.rotation.y += 0.002;
        }
        
        this.renderer.render(this.scene, this.camera);
    }

    /**
     * Handle window resize
     */
    onWindowResize() {
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }
}

// Export for use in mvp_caad.html
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CAADFrameLoader;
}

/**
 * USAGE INSTRUCTIONS
 * ==================
 * 
 * 1. When user provides SolidWorks file:
 *    - Export assembly as STEP (.step)
 *    - Convert STEP to GLTF using: https://products.aspose.app/3d/conversion/step-to-gltf
 *    - Or export directly as STL from SolidWorks
 * 
 * 2. Place file in: models/3d/caad_optimo_frame.gltf (or .stl)
 * 
 * 3. In mvp_caad.html, add Three.js:
 *    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
 *    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>
 *    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/STLLoader.js"></script>
 *    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
 * 
 * 4. Initialize:
 *    const loader = new CAADFrameLoader('render3d');
 *    await loader.init();
 *    await loader.loadSTL('models/3d/caad_optimo_frame.stl');
 * 
 * 5. Connect to controls:
 *    - When user changes dimension: loader.updateGeometry(dim, value)
 *    - When material changes: loader.applyMaterial(materialType)
 *    - When FEA results loaded: loader.visualizeFEA(stressData)
 */
