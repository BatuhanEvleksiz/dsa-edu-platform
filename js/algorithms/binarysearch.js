// ============================================
// Binary Search Visualization
// ============================================
class BinarySearchVisualizer {
    constructor() {
        this.array = [];
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.comparisons = 0;
    }

    init(container) {
        this.container = container;
        this.render();
        this.attachEventListeners();
        this.generateSortedArray();
    }

    render() {
        this.container.innerHTML = `
            <div class="visualization-wrapper">
                <div class="module-header">
                    <h2 class="module-title">Binary Search Visualization</h2>
                    <p class="module-description">
                        Binary Search is an efficient algorithm for finding an item from a sorted list of items.
                        It works by repeatedly dividing in half the portion of the list that could contain the item,
                        until you've narrowed down the possible locations to just one. With O(log n) time complexity,
                        it's significantly faster than linear search for large datasets.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Array Size:</label>
                            <input type="number" id="bsArraySize" value="15" min="5" max="20">
                        </div>
                        <button class="btn btn-secondary" id="bsGenerateArray">Generate New Array</button>
                    </div>

                    <div class="control-row">
                        <div class="input-group">
                            <label>Search Value:</label>
                            <input type="number" id="searchValue" placeholder="Enter number">
                        </div>
                        <button class="btn btn-primary" id="startSearch">Start Search</button>
                        <button class="btn btn-secondary" id="bsReset">Reset</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="bsSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="bsSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="bsArrayContainer" class="array-container"></div>
                </div>

                <div class="step-explanation" id="bsStepExplanation">
                    <strong>Step:</strong> <span id="bsCurrentStep">Enter a value and click 'Start Search' to begin.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Array Size</div>
                            <div class="info-value" id="bsArraySizeDisplay">15</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Comparisons</div>
                            <div class="info-value" id="bsComparisonCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Search Range</div>
                            <div class="info-value" id="searchRange">Full Array</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Time Complexity</div>
                            <div class="info-value" style="font-size: 1.2rem;">O(log n)</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Search Space</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-compare);"></div>
                        <span>Middle Element</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Found</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--text-tertiary);"></div>
                        <span>Eliminated</span>
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('bsGenerateArray').addEventListener('click', () => this.generateSortedArray());
        document.getElementById('startSearch').addEventListener('click', () => this.startSearch());
        document.getElementById('bsReset').addEventListener('click', () => this.reset());
        document.getElementById('bsSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        document.getElementById('bsArraySize').addEventListener('change', () => this.generateSortedArray());
        
        document.getElementById('searchValue').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startSearch();
        });
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('bsSpeedValue').textContent = speedText;
    }

    generateSortedArray() {
        const size = parseInt(document.getElementById('bsArraySize').value) || 15;
        // Generate sorted array with some gaps for realism
        this.array = [];
        let current = Math.floor(Math.random() * 10) + 1;
        
        for (let i = 0; i < size; i++) {
            this.array.push(current);
            current += Math.floor(Math.random() * 8) + 1;
        }
        
        this.comparisons = 0;
        this.updateStats();
        this.visualizeArray();
        this.updateStep('Sorted array generated. Enter a value to search.');
    }

    visualizeArray(left = -1, right = -1, mid = -1, found = -1, eliminated = []) {
        const container = document.getElementById('bsArrayContainer');
        container.innerHTML = '';

        this.array.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'array-item';
            item.textContent = value;
            item.setAttribute('data-index', index);

            if (index === found) {
                item.classList.add('sorted'); // Found
            } else if (index === mid) {
                item.classList.add('comparing'); // Current middle
            } else if (eliminated.includes(index)) {
                item.style.background = 'var(--text-tertiary)';
                item.style.opacity = '0.3';
            } else if (index >= left && index <= right && left !== -1) {
                item.style.background = 'var(--node-default)';
            } else if (left !== -1) {
                item.style.opacity = '0.3';
            }

            container.appendChild(item);
        });
    }

    async startSearch() {
        if (this.isAnimating) return;

        const target = parseInt(document.getElementById('searchValue').value);
        if (isNaN(target)) {
            window.Utils.showNotification('Please enter a valid number', 'error');
            return;
        }

        this.isAnimating = true;
        this.comparisons = 0;
        document.getElementById('startSearch').disabled = true;

        const result = await this.binarySearch(target);

        if (result !== -1) {
            this.updateStep(`Found ${target} at index ${result}!`);
            window.Utils.showNotification(`Found ${target} at index ${result}!`, 'success');
        } else {
            this.updateStep(`${target} not found in the array.`);
            window.Utils.showNotification(`${target} not found`, 'error');
        }

        this.isAnimating = false;
        document.getElementById('startSearch').disabled = false;
    }

    async binarySearch(target) {
        let left = 0;
        let right = this.array.length - 1;
        const eliminated = [];

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            this.comparisons++;
            this.updateStats();

            // Update search range display
            document.getElementById('searchRange').textContent = `[${left}, ${right}]`;

            // Visualize current state
            this.visualizeArray(left, right, mid, -1, eliminated);
            this.updateStep(`Checking middle element at index ${mid}: ${this.array[mid]}`);
            await window.Utils.sleep(this.animationSpeed);

            if (this.array[mid] === target) {
                // Found!
                this.visualizeArray(left, right, -1, mid, eliminated);
                return mid;
            }

            if (this.array[mid] < target) {
                // Eliminate left half
                this.updateStep(`${this.array[mid]} < ${target}. Target must be in right half. Eliminating indices [${left}...${mid}]`);
                for (let i = left; i <= mid; i++) {
                    eliminated.push(i);
                }
                left = mid + 1;
                this.updateStep(`New search range: [${left}, ${right}] (${right - left + 1} elements remaining)`);
            } else {
                // Eliminate right half
                this.updateStep(`${this.array[mid]} > ${target}. Target must be in left half. Eliminating indices [${mid}...${right}]`);
                for (let i = mid; i <= right; i++) {
                    eliminated.push(i);
                }
                right = mid - 1;
                this.updateStep(`New search range: [${left}, ${right}] (${right - left + 1} elements remaining)`);
            }

            this.visualizeArray(left, right, -1, -1, eliminated);
            await window.Utils.sleep(this.animationSpeed);
        }

        return -1; // Not found
    }

    reset() {
        this.isAnimating = false;
        document.getElementById('startSearch').disabled = false;
        document.getElementById('searchValue').value = '';
        this.generateSortedArray();
    }

    updateStep(message) {
        document.getElementById('bsCurrentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('bsArraySizeDisplay').textContent = this.array.length;
        document.getElementById('bsComparisonCount').textContent = this.comparisons;
    }
}

// Export for global access
window.BinarySearch = new BinarySearchVisualizer();
