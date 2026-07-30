// ============================================
// Bubble Sort Visualization
// ============================================
class BubbleSortVisualizer {
    constructor() {
        this.array = [];
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.comparisons = 0;
        this.swaps = 0;
    }

    init(container) {
        this.container = container;
        this.render();
        this.attachEventListeners();
        this.generateRandomArray();
    }

    render() {
        this.container.innerHTML = `
            <div class="visualization-wrapper">
                <div class="module-header">
                    <h2 class="module-title">Bubble Sort Visualization</h2>
                    <p class="module-description">
                        Bubble Sort is a simple comparison-based sorting algorithm that repeatedly steps through the list,
                        compares adjacent elements and swaps them if they're in the wrong order. The pass through the list
                        is repeated until the list is sorted. Despite O(n²) time complexity, it's excellent for learning
                        sorting fundamentals.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Array Size:</label>
                            <input type="number" id="arraySize" value="10" min="5" max="20">
                        </div>
                        <button class="btn btn-secondary" id="generateArray">Generate New Array</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="startSort">Start Sort</button>
                        <button class="btn btn-secondary" id="pauseSort" disabled>Pause</button>
                        <button class="btn btn-secondary" id="resetSort">Reset</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="sortSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="sortSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="arrayContainer" class="array-container"></div>
                </div>

                <div class="step-explanation" id="stepExplanation">
                    <strong>Step:</strong> <span id="currentStep">Click 'Start Sort' to begin visualization.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Array Size</div>
                            <div class="info-value" id="arraySizeDisplay">10</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Comparisons</div>
                            <div class="info-value" id="comparisonCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Swaps</div>
                            <div class="info-value" id="swapCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Time Complexity</div>
                            <div class="info-value" style="font-size: 1.2rem;">O(n²)</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Unsorted</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-compare);"></div>
                        <span>Comparing</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-visited);"></div>
                        <span>Sorted</span>
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        document.getElementById('generateArray').addEventListener('click', () => this.generateRandomArray());
        document.getElementById('startSort').addEventListener('click', () => this.startSort());
        document.getElementById('pauseSort').addEventListener('click', () => this.pauseSort());
        document.getElementById('resetSort').addEventListener('click', () => this.reset());
        document.getElementById('sortSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        document.getElementById('arraySize').addEventListener('change', () => this.generateRandomArray());
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('sortSpeedValue').textContent = speedText;
    }

    generateRandomArray() {
        const size = parseInt(document.getElementById('arraySize').value) || 10;
        this.array = window.Utils.generateRandomArray(size, 5, 100);
        this.comparisons = 0;
        this.swaps = 0;
        this.updateStats();
        this.visualizeArray();
        this.updateStep('Array generated. Click "Start Sort" to begin.');
    }

    visualizeArray(comparing = [], sorted = []) {
        const container = document.getElementById('arrayContainer');
        container.innerHTML = '';

        this.array.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'array-item';
            item.textContent = value;
            item.setAttribute('data-index', index);

            if (comparing.includes(index)) {
                item.classList.add('comparing');
            }
            if (sorted.includes(index)) {
                item.classList.add('sorted');
            }

            container.appendChild(item);
        });
    }

    async startSort() {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.isPaused = false;
        document.getElementById('startSort').disabled = true;
        document.getElementById('pauseSort').disabled = false;
        this.comparisons = 0;
        this.swaps = 0;

        await this.bubbleSort();

        this.isAnimating = false;
        document.getElementById('startSort').disabled = false;
        document.getElementById('pauseSort').disabled = true;
        window.Utils.showNotification('Sorting complete!', 'success');
    }

    pauseSort() {
        this.isPaused = !this.isPaused;
        document.getElementById('pauseSort').textContent = this.isPaused ? 'Resume' : 'Pause';
    }

    async bubbleSort() {
        const n = this.array.length;
        const sorted = [];

        for (let i = 0; i < n - 1; i++) {
            let swapped = false;
            
            this.updateStep(`Pass ${i + 1}: Comparing adjacent elements...`);

            for (let j = 0; j < n - i - 1; j++) {
                while (this.isPaused) {
                    await window.Utils.sleep(100);
                }

                this.comparisons++;
                this.updateStats();

                // Highlight comparing elements
                this.visualizeArray([j, j + 1], sorted);
                this.updateStep(`Comparing ${this.array[j]} and ${this.array[j + 1]}`);
                await window.Utils.sleep(this.animationSpeed);

                if (this.array[j] > this.array[j + 1]) {
                    // Swap
                    const temp1 = this.array[j];
                    const temp2 = this.array[j + 1];
                    [this.array[j], this.array[j + 1]] = [this.array[j + 1], this.array[j]];
                    swapped = true;
                    this.swaps++;
                    this.updateStats();

                    this.updateStep(`${temp1} > ${temp2}: Swapping positions [${j}] and [${j + 1}]`);
                    this.visualizeArray([j, j + 1], sorted);
                    await window.Utils.sleep(this.animationSpeed);
                } else {
                    this.updateStep(`${this.array[j]} ≤ ${this.array[j + 1]}: No swap needed`);
                }
            }

            sorted.push(n - i - 1);
            this.visualizeArray([], sorted);
            this.updateStep(`Pass ${i + 1} complete. Element at position ${n - i - 1} is now in correct position.`);
            await window.Utils.sleep(this.animationSpeed / 2);

            if (!swapped) {
                this.updateStep('Early termination: Array is already sorted! No swaps needed in this pass.');
                break;
            }
        }

        // Mark all as sorted
        for (let i = 0; i < n; i++) {
            sorted.push(i);
        }
        this.visualizeArray([], sorted);
        this.updateStep('Bubble Sort complete! All elements are sorted.');
    }

    reset() {
        this.isPaused = false;
        this.isAnimating = false;
        document.getElementById('startSort').disabled = false;
        document.getElementById('pauseSort').disabled = true;
        document.getElementById('pauseSort').textContent = 'Pause';
        this.generateRandomArray();
    }

    updateStep(message) {
        document.getElementById('currentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('arraySizeDisplay').textContent = this.array.length;
        document.getElementById('comparisonCount').textContent = this.comparisons;
        document.getElementById('swapCount').textContent = this.swaps;
    }
}

// Export for global access
window.BubbleSort = new BubbleSortVisualizer();
