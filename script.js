// NEO SCANNER - Modern Security Intelligence Platform
class NeoScanner {
    constructor() {
        this.activeBugs = [];
        this.scanResults = [];
        this.systemUptime = 0;
        this.isScanning = false;
        this.dataFlowChart = null;
        
        this.init();
    }

    init() {
        this.initializeEventListeners();
        this.startUptimeCounter();
        this.initializeCharts();
        this.showNotification('System initialized successfully', 'success');
        this.updateTerminal('system.init --start');
        this.updateTerminal('> NEO SCANNER v3.0 activated');
        this.updateTerminal('> All security protocols enabled');
    }

    initializeEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchSection(link.getAttribute('href').substring(1));
            });
        });

        // Terminal input
        document.getElementById('terminalInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.processTerminalCommand(e.target.value);
                e.target.value = '';
            }
        });

        // Auto-update stats
        setInterval(() => this.updateLiveStats(), 2000);
    }

    switchSection(sectionId) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[href="#${sectionId}"]`).classList.add('active');

        // Update sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
    }

    startUptimeCounter() {
        setInterval(() => {
            this.systemUptime++;
            const hours = Math.floor(this.systemUptime / 3600);
            const minutes = Math.floor((this.systemUptime % 3600) / 60);
            const seconds = this.systemUptime % 60;
            
            document.getElementById('uptime').textContent = 
                `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    initializeCharts() {
        const ctx = document.getElementById('dataFlowChart').getContext('2d');
        this.dataFlowChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: Array.from({length: 20}, (_, i) => ''),
                datasets: [{
                    label: 'Data Flow',
                    data: Array.from({length: 20}, () => Math.random() * 100),
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        display: false
                    },
                    y: {
                        display: false,
                        min: 0,
                        max: 100
                    }
                },
                interaction: {
                    intersect: false
                },
                animation: {
                    duration: 0
                }
            }
        });

        // Animate chart
        setInterval(() => {
            if (this.dataFlowChart) {
                const data = this.dataFlowChart.data.datasets[0].data;
                data.push(Math.random() * 100);
                data.shift();
                this.dataFlowChart.update('quiet');
            }
        }, 1000);
    }

    updateLiveStats() {
        // Update active bugs count
        document.getElementById('activeBugs').textContent = this.activeBugs.length;
        
        // Update vulnerabilities count
        const criticalCount = this.scanResults.filter(r => r.severity === 'critical').length;
        document.getElementById('vulnerabilities').textContent = this.scanResults.length;
        
        // Update data collected
        const totalData = this.activeBugs.reduce((sum, bug) => sum + (bug.data?.messages || 0), 0) * 0.1;
        document.getElementById('dataCollected').textContent = `${Math.round(totalData)}MB`;
        
        // Update threat level
        const threatLevel = this.activeBugs.length > 5 ? 'HIGH' : this.activeBugs.length > 2 ? 'MEDIUM' : 'LOW';
        document.getElementById('threatLevel').textContent = threatLevel;
    }

    // Scanner Methods
    startAdvancedScan() {
        const target = document.getElementById('targetUrl').value.trim();
        
        if (!target) {
            this.showNotification('Please enter a target URL', 'error');
            return;
        }

        if (!this.isValidUrl(target)) {
            this.showNotification('Please enter a valid URL', 'error');
            return;
        }

        if (this.isScanning) {
            this.showNotification('Scan already in progress', 'warning');
            return;
        }

        this.isScanning = true;
        this.scanResults = [];
        
        const scanStatus = document.getElementById('scanStatus');
        scanStatus.innerHTML = '<span class="status-scanning">SCANNING</span>';
        
        this.showNotification(`Starting advanced scan: ${target}`, 'success');
        this.updateTerminal(`scan.start --target ${target} --mode advanced`);
        
        this.simulateSecurityScan(target);
    }

    quickScan() {
        const target = document.getElementById('targetUrl').value.trim();
        if (target) {
            document.getElementById('targetUrl').value = target;
            this.startAdvancedScan();
        }
    }

    stopScan() {
        if (this.isScanning) {
            this.isScanning = false;
            document.getElementById('scanStatus').innerHTML = '<span class="status-idle">READY</span>';
            this.showNotification('Scan stopped', 'warning');
            this.updateTerminal('scan.stop --forced');
        }
    }

    simulateSecurityScan(target) {
        const steps = [
            'Initializing security scanner...',
            'Scanning for XSS vulnerabilities...',
            'Testing SQL injection points...',
            'Checking CSRF protection...',
            'Analyzing security headers...',
            'Scanning for information disclosure...',
            'Testing file inclusion vulnerabilities...',
            'Checking for exposed directories...'
        ];

        let step = 0;
        const scanInterval = setInterval(() => {
            if (!this.isScanning) {
                clearInterval(scanInterval);
                return;
            }

            if (step < steps.length) {
                this.updateTerminal(`> ${steps[step]}`);
                step++;
            } else {
                clearInterval(scanInterval);
                this.completeScan(target);
            }
        }, 800);
    }

    completeScan(target) {
        this.isScanning = false;
        document.getElementById('scanStatus').innerHTML = '<span class="status-complete">COMPLETE</span>';
        
        this.generateVulnerabilities(target);
        this.displayScanResults();
        
        this.showNotification(`Scan completed! Found ${this.scanResults.length} vulnerabilities`, 'success');
        this.updateTerminal('> Security scan completed successfully');
        this.updateTerminal(`> Vulnerabilities found: ${this.scanResults.length}`);
    }

    generateVulnerabilities(target) {
        const vulnerabilities = [
            {
                title: 'Reflected XSS in Search Function',
                severity: 'high',
                description: 'User input is reflected without proper encoding',
                location: `${target}/search?q=test`,
                remediation: 'Implement proper output encoding'
            },
            {
                title: 'SQL Injection in Login Form',
                severity: 'critical',
                description: 'Authentication bypass possible through SQL injection',
                location: `${target}/login`,
                remediation: 'Use parameterized queries'
            },
            {
                title: 'Missing CSRF Tokens',
                severity: 'medium',
                description: 'Forms lack CSRF protection',
                location: `${target}/user/profile`,
                remediation: 'Implement CSRF tokens'
            }
        ];

        // Add more vulnerabilities for deep scan
        if (document.getElementById('deepScan').checked) {
            vulnerabilities.push(
                {
                    title: 'Local File Inclusion',
                    severity: 'high',
                    description: 'Ability to read local files through parameter manipulation',
                    location: `${target}/file?name=../../../etc/passwd`,
                    remediation: 'Validate and sanitize file paths'
                },
                {
                    title: 'Exposed Directory Listing',
                    severity: 'medium',
                    description: 'Directory listing is enabled',
                    location: `${target}/uploads/`,
                    remediation: 'Disable directory listing'
                }
            );
        }

        this.scanResults = vulnerabilities;
    }

    displayScanResults() {
        const container = document.getElementById('resultsContainer');
        const summary = document.querySelector('.result-summary');
        
        if (this.scanResults.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h4>No Vulnerabilities Found</h4>
                    <p>The target appears to be secure</p>
                </div>
            `;
            return;
        }

        // Update summary
        const counts = { critical: 0, high: 0, medium: 0, low: 0 };
        this.scanResults.forEach(result => {
            counts[result.severity]++;
        });

        summary.querySelectorAll('.severity').forEach(severity => {
            const level = severity.classList[1];
            severity.setAttribute('data-count', counts[level]);
        });

        // Display results
        container.innerHTML = this.scanResults.map(result => `
            <div class="vulnerability-item" style="margin-bottom: 15px; padding: 15px; background: var(--bg-secondary); border-radius: var(--radius-md); border-left: 4px solid var(--${result.severity === 'critical' ? 'accent' : result.severity === 'high' ? 'warning' : result.severity === 'medium' ? 'primary' : 'success'});">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                    <h4 style="color: var(--text-primary); margin: 0;">${result.title}</h4>
                    <span class="severity ${result.severity}" style="font-size: 0.7rem;">${result.severity.toUpperCase()}</span>
                </div>
                <p style="color: var(--text-secondary); margin-bottom: 8px; font-size: 0.9rem;">${result.description}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem;">
                    <span style="color: var(--text-muted);">Location: ${result.location}</span>
                    <span style="color: var(--success);">Remediation: ${result.remediation}</span>
                </div>
            </div>
        `).join('');
    }

    // Messenger Bug Methods
    toggleBugDetails(platform) {
        const config = document.getElementById(`${platform}Config`);
        const icon = event.currentTarget.querySelector('i');
        
        if (config.classList.contains('active')) {
            config.classList.remove('active');
            icon.className = 'fas fa-chevron-down';
        } else {
            config.classList.add('active');
            icon.className = 'fas fa-chevron-up';
        }
    }

    generateWABug() {
        const number = document.getElementById('waNumber').value.trim();
        const bugType = document.getElementById('waBugType').value;
        
        if (!this.isValidPhoneNumber(number)) {
            this.showNotification('Please enter a valid phone number', 'error');
            return;
        }

        const bug = {
            id: `WA_${Date.now()}`,
            platform: 'whatsapp',
            target: number,
            type: bugType,
            status: 'active',
            created: new Date(),
            data: { messages: 0, locations: 0 }
        };

        this.activeBugs.push(bug);
        this.startBugMonitoring(bug);
        this.showNotification(`WhatsApp bug deployed to ${number}`, 'success');
        this.updateTerminal(`bug.deploy --platform whatsapp --target ${number}`);
    }

    generateTGBug() {
        const username = document.getElementById('tgUsername').value.trim();
        const bugType = document.getElementById('tgBugType').value;
        
        if (!username) {
            this.showNotification('Please enter a target username', 'error');
            return;
        }

        const bug = {
            id: `TG_${Date.now()}`,
            platform: 'telegram',
            target: username,
            type: bugType,
            status: 'active',
            created: new Date()
        };

        this.activeBugs.push(bug);
        this.startBugMonitoring(bug);
        this.showNotification(`Telegram bug deployed to ${username}`, 'success');
        this.updateTerminal(`bug.deploy --platform telegram --target ${username}`);
    }

    generateIGBug() {
        const username = document.getElementById('igUsername').value.trim();
        const bugType = document.getElementById('igBugType').value;
        
        if (!username) {
            this.showNotification('Please enter a target username', 'error');
            return;
        }

        const bug = {
            id: `IG_${Date.now()}`,
            platform: 'instagram',
            target: username,
            type: bugType,
            status: 'active',
            created: new Date()
        };

        this.activeBugs.push(bug);
        this.startBugMonitoring(bug);
        this.showNotification(`Instagram bug deployed to ${username}`, 'success');
        this.updateTerminal(`bug.deploy --platform instagram --target ${username}`);
    }

    startBugMonitoring(bug) {
        const interval = setInterval(() => {
            const bugIndex = this.activeBugs.findIndex(b => b.id === bug.id);
            if (bugIndex === -1) {
                clearInterval(interval);
                return;
            }

            // Simulate data collection
            if (bug.platform === 'whatsapp') {
                this.activeBugs[bugIndex].data.messages += Math.floor(Math.random() * 3);
                this.activeBugs[bugIndex].data.locations += Math.floor(Math.random() * 2);
            }

            this.updateConnectionsList();
        }, 3000);
    }

    updateConnectionsList() {
        const container = document.getElementById('connectionsList');
        container.innerHTML = this.activeBugs.map(bug => `
            <div class="connection-item">
                <div class="connection-info">
                    <div class="connection-icon">
                        <i class="fab fa-${bug.platform}"></i>
                    </div>
                    <div class="connection-details">
                        <span class="connection-name">${bug.platform.charAt(0).toUpperCase() + bug.platform.slice(1)} Bug</span>
                        <span class="connection-status active">Active</span>
                    </div>
                </div>
                <div class="connection-stats">
                    ${bug.data ? `
                        <span class="stat">${bug.data.messages} Msgs</span>
                        <span class="stat">${bug.data.locations} Loc</span>
                    ` : '<span class="stat">Monitoring</span>'}
                </div>
            </div>
        `).join('');
    }

    // Terminal Methods
    processTerminalCommand(command) {
        this.updateTerminal(`neo@scanner:~$ ${command}`);
        
        const args = command.toLowerCase().split(' ');
        const mainCommand = args[0];
        
        switch(mainCommand) {
            case 'help':
                this.updateTerminal('> Available commands:');
                this.updateTerminal('>   scan [target] - Start security scan');
                this.updateTerminal('>   bugs list - Show active bugs');
                this.updateTerminal('>   system status - Show system status');
                this.updateTerminal('>   clear - Clear terminal');
                break;
                
            case 'scan':
                if (args[1]) {
                    document.getElementById('targetUrl').value = args[1];
                    this.startAdvancedScan();
                } else {
                    this.updateTerminal('> Usage: scan [target-url]');
                }
                break;
                
            case 'bugs':
                if (args[1] === 'list') {
                    this.updateTerminal('> Active bugs:');
                    this.activeBugs.forEach(bug => {
                        this.updateTerminal(`>   ${bug.id} - ${bug.platform} - ${bug.target}`);
                    });
                }
                break;
                
            case 'system':
                if (args[1] === 'status') {
                    this.updateTerminal('> System Status:');
                    this.updateTerminal(`>   Uptime: ${document.getElementById('uptime').textContent}`);
                    this.updateTerminal(`>   Active bugs: ${this.activeBugs.length}`);
                    this.updateTerminal(`>   Vulnerabilities: ${this.scanResults.length}`);
                }
                break;
                
            case 'clear':
                this.clearTerminal();
                break;
                
            default:
                this.updateTerminal('> Command not found. Type "help" for available commands.');
        }
    }

    updateTerminal(text) {
        const output = document.getElementById('terminalOutput');
        const line = document.createElement('div');
        
        if (text.startsWith('>')) {
            line.className = 'terminal-line output';
            line.textContent = text;
        } else {
            line.className = 'terminal-line';
            if (text.includes('$')) {
                const [prompt, command] = text.split('$ ');
                line.innerHTML = `<span class="prompt">${prompt}$</span> <span class="command">${command}</span>`;
            } else {
                line.textContent = text;
            }
        }
        
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
    }

    clearTerminal() {
        document.getElementById('terminalOutput').innerHTML = '';
        this.updateTerminal('Terminal cleared');
    }

    runDiagnostic() {
        this.updateTerminal('system.diagnostic --run');
        this.updateTerminal('> Checking system integrity...');
        this.updateTerminal('> Verifying security modules...');
        this.updateTerminal('> Testing network connectivity...');
        this.updateTerminal('> Diagnostic completed - All systems operational');
        this.showNotification('System diagnostic completed', 'success');
    }

    // Utility Methods
    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    isValidPhoneNumber(number) {
        return /^[\+]?[0-9]{10,15}$/.test(number.replace(/\s/g, ''));
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notificationContainer');
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation-triangle' : 'info'}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.neoscanner = new NeoScanner();
    
    // Add particles background
    const particlesScript = document.createElement('script');
    particlesScript.src = 'https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js';
    particlesScript.onload = () => {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: '#6366f1' },
                shape: { type: 'circle' },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#6366f1',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                }
            }
        });
    };
    document.head.appendChild(particlesScript);
});

// Global functions for HTML onclick attributes
function startAdvancedScan() { window.neoscanner.startAdvancedScan(); }
function quickScan() { window.neoscanner.quickScan(); }
function stopScan() { window.neoscanner.stopScan(); }
function toggleBugDetails(platform) { window.neoscanner.toggleBugDetails(platform); }
function generateWABug() { window.neoscanner.generateWABug(); }
function generateTGBug() { window.neoscanner.generateTGBug(); }
function generateIGBug() { window.neoscanner.generateIGBug(); }
function clearTerminal() { window.neoscanner.clearTerminal(); }
function runDiagnostic() { window.neoscanner.runDiagnostic(); }