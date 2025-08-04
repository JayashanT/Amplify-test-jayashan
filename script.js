const letterDistances = {
    A: { B: 2, C: 4, D: 6, E: 8, F: 10, G: 12 },
    B: { A: 2, C: 3, D: 5, E: 7, F: 9, G: 11 },
    C: { A: 4, B: 3, D: 2, E: 4, F: 6, G: 8 },
    D: { A: 6, B: 5, C: 2, E: 3, F: 5, G: 7 },
    E: { A: 8, B: 7, C: 4, D: 3, F: 2, G: 4 },
    F: { A: 10, B: 9, C: 6, D: 5, E: 2, G: 3 },
    G: { A: 12, B: 11, C: 8, D: 7, E: 4, F: 3 }
  };

const fromNodeSelect = document.getElementById('fromNode');
const toNodeSelect = document.getElementById('toNode');
const clearBtn = document.getElementById('clearBtn');
const calculateBtn = document.getElementById('calculateBtn');
const resultContent = document.getElementById('resultContent');
const illustrationSection = document.getElementById('illustrationSection');
const resultSection = document.getElementById('resultSection');

function getDistanceWithPath(start, end) {
    const s = start.toUpperCase();
    const e = end.toUpperCase();
  
    if (!letterDistances[s] || !letterDistances[e]) {
      return `Invalid input: ${s} or ${e} is not in range A-G.`;
    }
  
    const path = [s];
    let totalDistance = 0;
  
    const step = s < e ? 1 : -1;
    let currentCharCode = s.charCodeAt(0);
  
    while (currentCharCode !== e.charCodeAt(0)) {
      const nextCharCode = currentCharCode + step;
      const current = String.fromCharCode(currentCharCode);
      const next = String.fromCharCode(nextCharCode);
  
      const distance = letterDistances[current][next];
      if (distance == null) {
        return `No valid path between ${current} and ${next}.`;
      }
  
      totalDistance += distance;
      path.push(next);
      currentCharCode = nextCharCode;
    }
  
    return {
      path: path.join(" , "),
      distance: totalDistance
    };
  }

// Switch from illustration to results
function switchToResults() {
    // Add results mode class to main card
    document.querySelector('.main-card').classList.add('results-mode');
    
    // Fade out illustration
    illustrationSection.classList.add('fade-out');
    
    setTimeout(() => {
        // Hide illustration and show results
        illustrationSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        
        // Fade in results
        setTimeout(() => {
            resultSection.classList.add('fade-in');
        }, 50);
    }, 300);
}

// Switch from results to illustration
function switchToIllustration() {
    // Remove results mode class from main card
    document.querySelector('.main-card').classList.remove('results-mode');
    
    // Fade out results
    resultSection.classList.remove('fade-in');
    resultSection.classList.add('fade-out');
    
    setTimeout(() => {
        // Hide results and show illustration
        resultSection.classList.add('hidden');
        illustrationSection.classList.remove('hidden');
        
        // Fade in illustration
        setTimeout(() => {
            illustrationSection.classList.remove('fade-out');
        }, 50);
    }, 300);
}

// Calculate button functionality
function handleCalculate() {
    const fromNode = fromNodeSelect.value;
    const toNode = toNodeSelect.value;
    
    // Validate inputs
    if (!fromNode || !toNode) {
        showError('Please select both "From Node" and "To Node"');
        return;
    }
    
    if (fromNode === toNode) {
        showError('Start and end nodes cannot be the same');
        return;
    }
    
    // try {
        const result = getDistanceWithPath(fromNode, toNode);
        console.log(result);

        showResults(result,fromNode,toNode);
        return;
}

// Clear button functionality
function handleClear() {
    // Reset dropdowns
    fromNodeSelect.value = '';
    toNodeSelect.value = '';
    
    // Switch back to illustration
    switchToIllustration();
    
    // Focus on first dropdown
    fromNodeSelect.focus();
}

// Show results in exact format from image
function showResults(result, fromNode, toNode) {
    
    switchToResults();
    
    setTimeout(() => {
        resultContent.innerHTML = `
        <div class="result-display">
            <div class="result-path">
                From Node Name = "${fromNode}", To Node Name = "${toNode}": ${result.path}
                
                <div>
                <br/>
                Total Distance: ${result.distance}
                </div>
            </div>
        </div>
    `;
    }, 350);
   
}

// Show error message
function showError(message) {
    // Switch to results view first
    switchToResults();
    
    setTimeout(() => {
        resultContent.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                ${message}
            </div>
        `;
    }, 350);
}

// Event listeners
calculateBtn.addEventListener('click', handleCalculate);
clearBtn.addEventListener('click', handleClear);

// Enter key support for dropdowns
fromNodeSelect.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        toNodeSelect.focus();
    }
});

toNodeSelect.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleCalculate();
    }
});

// Prevent form submission on Enter
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Focus on first dropdown when page loads
    fromNodeSelect.focus();
    
    // Add loading animation to calculate button
    calculateBtn.addEventListener('click', function() {
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calculating...';
        this.disabled = true;
        
        setTimeout(() => {
            this.innerHTML = originalText;
            this.disabled = false;
        }, 1000);
    });
});

// Add visual feedback for dropdowns
fromNodeSelect.addEventListener('change', function() {
    this.style.borderColor = this.value ? '#10b981' : '#d1d5db';
});

toNodeSelect.addEventListener('change', function() {
    this.style.borderColor = this.value ? '#10b981' : '#d1d5db';
});

// Add hover effects for buttons
clearBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
});

clearBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
});

calculateBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
});

calculateBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
}); 