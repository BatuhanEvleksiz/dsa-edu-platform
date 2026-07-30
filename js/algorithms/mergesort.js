// ============================================
// Merge Sort Visualization
// ============================================
class MergeSortVisualizer {
    constructor() {
        this.array = [];
        this.animationSpeed = 500;
        this.isAnimating = false;
        this.comparisons = 0;
        this.merges = 0;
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
                    <h2 class="module-title">Merge Sort Visualization</h2>
                    <p class="module-description">
                        Merge Sort is a stable, divide-and-conquer sorting algorithm that divides the array into halves,
                        recursively sorts them, and then merges the sorted halves. With guaranteed O(n log n) time complexity
                        in all cases, it's highly predictable and efficient for large datasets.
                    </p>
                </div>

                <div class="control-panel">
                    <div class="control-row">
                        <div class="input-group">
                            <label>Array Size:</label>
                            <input type="number" id="msArraySize" value="10" min="5" max="16">
                        </div>
                        <button class="btn btn-secondary" id="msGenerateArray">Generate New Array</button>
                    </div>

                    <div class="control-row">
                        <button class="btn btn-primary" id="msStartSort">Start Sort</button>
                        <button class="btn btn-secondary" id="msResetSort">Reset</button>
                    </div>

                    <div class="speed-control">
                        <div class="speed-label">
                            <span>Animation Speed</span>
                            <span class="speed-value" id="msSpeedValue">Medium</span>
                        </div>
                        <input type="range" class="speed-slider" id="msSpeed" min="1" max="100" value="50">
                    </div>
                </div>

                <div class="canvas-container">
                    <div id="msArrayContainer" class="array-container"></div>
                </div>

                <div class="step-explanation" id="msStepExplanation">
                    <strong>Step:</strong> <span id="msCurrentStep">Click 'Start Sort' to begin visualization.</span>
                </div>

                <div class="info-panel">
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Array Size</div>
                            <div class="info-value" id="msArraySizeDisplay">10</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Comparisons</div>
                            <div class="info-value" id="msComparisonCount">0</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Merges</div>
                            <div class="info-value" id="msMergeCount">0</div>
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
                        <div class="legend-color" style="background: var(--node-compare);"></div>
                        <span>Merging</span>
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
        document.getElementById('msGenerateArray').addEventListener('click', () => this.generateRandomArray());
        document.getElementById('msStartSort').addEventListener('click', () => this.startSort());
        document.getElementById('msResetSort').addEventListener('click', () => this.reset());
        document.getElementById('msSpeed').addEventListener('input', (e) => this.updateSpeed(e));
        document.getElementById('msArraySize').addEventListener('change', () => this.generateRandomArray());
    }

    updateSpeed(e) {
        const value = parseInt(e.target.value);
        this.animationSpeed = window.Utils.calculateSpeed(value);
        
        const speedText = value < 33 ? 'Slow' : value < 66 ? 'Medium' : 'Fast';
        document.getElementById('msSpeedValue').textContent = speedText;
    }

    generateRandomArray() {
        const size = parseInt(document.getElementById('msArraySize').value) || 10;
        this.array = window.Utils.generateRandomArray(size, 5, 100);
        this.comparisons = 0;
        this.merges = 0;
        this.updateStats();
        this.visualizeArray();
        this.updateStep('Array generated. Click "Start Sort" to begin.');
    }

    visualizeArray(merging = [], sorted = []) {
        const container = document.getElementById('msArrayContainer');
        container.innerHTML = '';

        this.array.forEach((value, index) => {
            const item = document.createElement('div');
            item.className = 'array-item';
            item.textContent = value;
            item.setAttribute('data-index', index);

            if (merging.includes(index)) {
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
        document.getElementById('msStartSort').disabled = true;
        this.comparisons = 0;
        this.merges = 0;

        await this.mergeSort(0, this.array.length - 1);

        // Mark all as sorted
        const sorted = Array.from({ length: this.array.length }, (_, i) => i);
        this.visualizeArray([], sorted);
        this.updateStep('Merge Sort complete! Array is sorted.');

        this.isAnimating = false;
        document.getElementById('msStartSort').disabled = false;
        window.Utils.showNotification('Sorting complete!', 'success');
    }

    async mergeSort(left, right) {
        if (left >= right) return;

        const mid = Math.floor((left + right) / 2);

        this.updateStep(`Dividing array: indices [${left}...${mid}] and [${mid + 1}...${right}]`);
        await window.Utils.sleep(this.animationSpeed);

        await this.mergeSort(left, mid);
        await this.mergeSort(mid + 1, right);
        await this.merge(left, mid, right);
    }

    async merge(left, mid, right) {
        const leftArr = [];
        const rightArr = [];

        for (let i = left; i <= mid; i++) {
            leftArr.push(this.array[i]);
        }
        for (let i = mid + 1; i <= right; i++) {
            rightArr.push(this.array[i]);
        }

        this.updateStep(`Merging subarrays: [${leftArr.join(', ')}] and [${rightArr.join(', ')}]`);
        
        const mergingIndices = [];
        for (let i = left; i <= right; i++) {
            mergingIndices.push(i);
        }
        this.visualizeArray(mergingIndices);
        await window.Utils.sleep(this.animationSpeed);

        let i = 0, j = 0, k = left;

        while (i < leftArr.length && j < rightArr.length) {
            this.comparisons++;
            this.updateStats();

            if (leftArr[i] <= rightArr[j]) {
                this.array[k] = leftArr[i];
                i++;
            } else {
                this.array[k] = rightArr[j];
                j++;
            }
            
            this.merges++;
            this.updateStats();
            this.visualizeArray(mergingIndices);
            await window.Utils.sleep(this.animationSpeed / 2);
            
            k++;
        }

        while (i < leftArr.length) {
            this.array[k] = leftArr[i];
            i++;
            k++;
            this.merges++;
            this.updateStats();
            this.visualizeArray(mergingIndices);
            await window.Utils.sleep(this.animationSpeed / 2);
        }

        while (j < rightArr.length) {
            this.array[k] = rightArr[j];
            j++;
            k++;
            this.merges++;
            this.updateStats();
            this.visualizeArray(mergingIndices);
            await window.Utils.sleep(this.animationSpeed / 2);
        }

        this.updateStep(`Merged: [${this.array.slice(left, right + 1).join(', ')}]`);
        await window.Utils.sleep(this.animationSpeed);
    }

    reset() {
        this.isAnimating = false;
        document.getElementById('msStartSort').disabled = false;
        this.generateRandomArray();
    }

    updateStep(message) {
        document.getElementById('msCurrentStep').textContent = message;
    }

    updateStats() {
        document.getElementById('msArraySizeDisplay').textContent = this.array.length;
        document.getElementById('msComparisonCount').textContent = this.comparisons;
        document.getElementById('msMergeCount').textContent = this.merges;
    }
}

window.MergeSort = new MergeSortVisualizer();
