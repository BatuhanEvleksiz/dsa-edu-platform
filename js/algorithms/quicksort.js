// ============================================
// Quick Sort Visualization
// ============================================
class QuickSortVisualizer {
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
                    <h2 class="module-title">Quick Sort Visualization</h2>
                    <p class="module-description">
                        Quick Sort is a highly efficient divide-and-conquer sorting algorithm. It works by selecting a 'pivot'
                        element and partitioning the array around it, placing smaller elements before and larger elements after.
                        With average O(n log n) time complexity, it's one of the fastest sorting algorithms in practice.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Array Size:</label>
                            <input type="number" id="qsArraySize" value="12" min="5" max="20">
                        </div>
                        <button class="btn btn-secondary" id="qsGenerateArray">Generate New Array</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="qsStartSort">Start Sort</button>
                        <button class="btn btn-secondary" id="qsPauseSort" disabled>Pause</button>
                        <button class="btn btn-secondary" id="qsResetSort">Reset</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="qsSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="qsSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="qsArrayContainer" class="array-container"></div>
                </div>

                <div class="step-explanation" id="qsStepExplanation">
                    <strong>Step:</strong> <span id="qsCurrentStep">Click 'Start Sort' to begin visualization.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Array Size</div>
                            <div class="info-value" id="qsArraySizeDisplay">12</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Comparisons</div>
                            <div class="info-value" id="qsComparisonCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Swaps</div>
                            <div class="info-value" id="qsSwapCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Time Complexity</div>
                            <div class="info-value" style="font-size: 1.2rem;">O(n log n)</div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-default);"></div>
                        <span>Unsorted</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: var(--node-active);"></div>
                        <span>Pivot</span>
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
        document.getElementById('qsGenerateArray').addEventListener('click', () => this.generateRandomArray());
        document.getElementById('qsStartSort').addEventListener('click', () => this.startSort());
        document.getElementById('qsPauseSort').addEventListener('click', () => this.pauseSort());
        document.getElementById('qsResetSort').addEventListener('click', () => this.reset());
        document.getElementById('qsSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        document.getElementById('qsArraySize').addEventListener('change', () => this.generateRandomArray());
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('qsSpeedValue').textContent = speedText;
    }

    generateRandomArray() {
        const size = parseInt(document.getElementById('qsArraySize').value) || 12;
        this.array = window.Utils.generateRandomArray(size, 5, 100);
        this.comparisons = 0;
        this.swaps = 0;
        this.updateStats();
        this.visualizeArray();
        this.updateStep('Array generated. Click "Start Sort" to begin.');
    }

    visualizeArray(comparing = [], pivot = -1, sorted = []) {
        const container = document.getElementById('qsArrayContainer');
        container.innerHTML = '';

        this.array.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'array-item';
            item.textContent = value;
            item.setAttribute('data-index', index);

            if (index === pivot) {
                item.style.background = 'var(--node-active)';
            } else if (comparing.includes(index)) {
                item.classList.add('comparing');
            } else if (sorted.includes(index)) {
                item.classList.add('sorted');
            }

            container.appendChild(item);
        });
    }

    async startSort() {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.isPaused = false;
        document.getElementById('qsStartSort').disabled = true;
        document.getElementById('qsPauseSort').disabled = false;
        this.comparisons = 0;
        this.swaps = 0;

        await this.quickSort(0, this.array.length - 1, []);

        this.isAnimating = false;
        document.getElementById('qsStartSort').disabled = false;
        document.getElementById('qsPauseSort').disabled = true;
        window.Utils.showNotification('Sorting complete!', 'success');
    }

    pauseSort() {
        this.isPaused = !this.isPaused;
        document.getElementById('qsPauseSort').textContent = this.isPaused ? 'Resume' : 'Pause';
    }

    async quickSort(low, high, sorted) {
        if (low < high) {
            const pi = await this.partition(low, high, sorted);
            sorted.push(pi);
            
            await this.quickSort(low, pi - 1, sorted);
            await this.quickSort(pi + 1, high, sorted);
        } else if (low === high && !sorted.includes(low)) {
            sorted.push(low);
        }
    }

    async partition(low, high, sorted) {
        while (this.isPaused) {
            await window.Utils.sleep(100);
        }

        const pivot = this.array[high];
        this.updateStep(`Selected pivot: ${pivot} at index ${high}`);
        this.visualizeArray([], high, sorted);
        await window.Utils.sleep(this.animationSpeed);

        let i = low - 1;

        for (let j = low; j < high; j++) {
            while (this.isPaused) {
                await window.Utils.sleep(100);
            }

            this.comparisons++;
            this.updateStats();

            this.visualizeArray([j], high, sorted);
            this.updateStep(`Comparing ${this.array[j]} with pivot ${pivot}`);
            await window.Utils.sleep(this.animationSpeed);

            if (this.array[j] < pivot) {
                i++;
                [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
                this.swaps++;
                this.updateStats();

                if (i !== j) {
                    this.updateStep(`Swapped ${this.array[j]} and ${this.array[i]}`);
                    this.visualizeArray([i, j], high, sorted);
                    await window.Utils.sleep(this.animationSpeed);
                }
            }
        }

        [this.array[i + 1], this.array[high]] = [this.array[high], this.array[i + 1]];
        this.swaps++;
        this.updateStats();

        this.updateStep(`Placed pivot ${pivot} at correct position ${i + 1}`);
        this.visualizeArray([i + 1], -1, sorted);
        await window.Utils.sleep(this.animationSpeed);

        return i + 1;
    }

    reset() {
        this.isPaused = false;
        this.isAnimating = false;
        document.getElementById('qsStartSort').disabled = false;
        document.getElementById('qsPauseSort').disabled = true;
        document.getElementById('qsPauseSort').textContent = 'Pause';
        this.generateRandomArray();
    }

    updateStep(message) {
        document.getElementById('qsCurrentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('qsArraySizeDisplay').textContent = this.array.length;
        document.getElementById('qsComparisonCount').textContent = this.comparisons;
        document.getElementById('qsSwapCount').textContent = this.swaps;
    }
}

window.QuickSort = new QuickSortVisualizer();
