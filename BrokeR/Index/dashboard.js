// Dashboard JavaScript
let currentScreen = 'Dashboard';

function initDashboard() {
    renderDashboard();
}

function renderDashboard() {
    const app = document.getElementById('dashboard-app');
    app.innerHTML = `
        ${renderSidebar()}
        ${renderCurrentScreen()}
    `;
}

function navigateToScreen(screenName) {
    currentScreen = screenName;
    renderDashboard();
}

function logout() {
    document.getElementById('dashboard-app').classList.add('hidden');
    document.getElementById('dashboard-app').style.display = 'none';
    document.getElementById('landing-page').classList.remove('hidden');
    showLogin();
}

function renderSidebar() {
    const navItems = [
        { icon: '📊', label: 'Dashboard' },
        { icon: '👤', label: 'Profile' },
        { icon: '👥', label: 'Clients' },
        { icon: '🏢', label: 'Listings' },
        { icon: '📅', label: 'Viewing Calendar' },
        { icon: '💰', label: 'Commissions' },
        { icon: '🗓️', label: 'Calendar' },
        { icon: '📄', label: 'Documents' },
    ];

    return `
        <div style="width: 240px; background-color: #0f1420; border-right: 1px solid #1a1f2e; display: flex; flex-direction: column;">
            <!-- Logo -->
            <div style="padding: 1.5rem;">
                <div style="display: flex; align-items: center; gap: 0.25rem;">
                    <span style="color: white; letter-spacing: -0.02em; font-size: 28px; font-weight: 800;">BrokeR</span>
                    <span style="color: #ff6b35; font-size: 28px; font-weight: 800;">R</span>
                    <span style="color: #ff6b35; font-size: 14px; vertical-align: super;">PH</span>
                </div>
            </div>
            
            <!-- Navigation -->
            <nav style="flex: 1; padding: 0 0.75rem; display: flex; flex-direction: column; gap: 0.25rem;">
                ${navItems.map(item => `
                    <button
                        onclick="navigateToScreen('${item.label}')"
                        style="width: 100%; display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: 0.5rem; transition: all 0.2s; cursor: pointer; border: none; ${
                            currentScreen === item.label
                                ? 'background-color: #ff6b35; color: white;'
                                : 'background-color: transparent; color: #9ca3af;'
                        }"
                    >
                        <span style="font-size: 20px;">${item.icon}</span>
                        <span style="font-size: 14px;">${item.label}</span>
                    </button>
                `).join('')}
            </nav>
            
            <!-- Logout -->
            <div style="padding: 1rem;">
                <button 
                    onclick="logout()"
                    class="btn-ghost"
                    style="width: 100%; justify-content: flex-start; gap: 0.75rem; padding: 0.75rem;"
                >
                    <span style="font-size: 20px;">🚪</span>
                    <span style="font-size: 14px;">Log Out</span>
                </button>
            </div>
        </div>
    `;
}

function renderCurrentScreen() {
    switch (currentScreen) {
        case 'Dashboard':
            return renderDashboardMain();
        case 'Profile':
            return renderProfile();
        case 'Clients':
            return renderClients();
        case 'Listings':
            return renderListings();
        case 'Viewing Calendar':
            return renderViewingCalendar();
        case 'Commissions':
            return renderCommissions();
        case 'Calendar':
            return renderCalendar();
        case 'Documents':
            return renderDocuments();
        default:
            return renderDashboardMain();
    }
}

function renderDashboardMain() {
    return `
        <!-- Main Dashboard Center -->
        <div style="flex: 1; overflow-y: auto; background-color: #0a0e1a;">
            <div style="padding: 2rem;">
                <h1 style="color: white; margin-bottom: 2rem; font-size: 36px; font-weight: 700;">Welcome, Juan!</h1>
                
                <!-- Performance Snapshot -->
                <div style="margin-bottom: 2rem;">
                    <h2 style="color: white; margin-bottom: 1rem; font-size: 20px; font-weight: 600;">Performance Snapshot</h2>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1rem;">
                        <div class="card">
                            <div style="color: #ff6b35; margin-bottom: 0.5rem; font-size: 32px; font-weight: 700;">124</div>
                            <div style="color: #9ca3af; font-size: 14px;">New Leads</div>
                        </div>
                        <div class="card">
                            <div style="color: #ff6b35; margin-bottom: 0.5rem; font-size: 32px; font-weight: 700;">4.5%</div>
                            <div style="color: #9ca3af; font-size: 14px;">Conversion Rate</div>
                        </div>
                        <div class="card">
                            <div style="color: #ff6b35; margin-bottom: 0.5rem; font-size: 32px; font-weight: 700;">₱ 1.2M</div>
                            <div style="color: #9ca3af; font-size: 14px;">Revenue YTD</div>
                        </div>
                    </div>
                    <button class="btn btn-primary">View Detailed Analytics</button>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; margin-bottom: 2rem;">
                    <!-- Agent Insights -->
                    <div class="card">
                        <h3 style="color: white; margin-bottom: 1rem; font-size: 16px; font-weight: 600;">Agent Insights</h3>
                        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: #9ca3af; font-size: 14px;">Client Interactions</span>
                                <span style="color: white;">142</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: #9ca3af; font-size: 14px;">Closed Deals</span>
                                <span style="color: #ff6b35;">8</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: #9ca3af; font-size: 14px;">Active Listings</span>
                                <span style="color: white;">23</span>
                            </div>
                        </div>
                    </div>

                    <!-- Commission View -->
                    <div class="card">
                        <h3 style="color: white; margin-bottom: 1rem; font-size: 16px; font-weight: 600;">Commission View</h3>
                        <div style="display: flex; gap: 1rem;">
                            <div style="width: 80px; height: 80px; background-color: #1a1f2e; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 32px;">🏠</div>
                            <div style="flex: 1;">
                                <div style="color: white; margin-bottom: 0.25rem;">Luxury Condo - Makati</div>
                                <div style="color: #9ca3af; font-size: 14px; margin-bottom: 0.5rem;">3BR, 2BA • ₱15M</div>
                                <div style="color: #ff6b35; font-size: 14px;">Commission Due: 10/25 • ₱450,000</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Quick Actions -->
                <div style="margin-bottom: 2rem;">
                    <h2 style="color: white; margin-bottom: 1rem; font-size: 20px; font-weight: 600;">Quick Actions</h2>
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem;">
                        <button class="btn-secondary" style="height: auto; padding: 1rem; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 24px; color: #ff6b35;">➕</span>
                            <span style="font-size: 14px;">Add New Listing</span>
                        </button>
                        <button class="btn-secondary" style="height: auto; padding: 1rem; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 24px; color: #ff6b35;">💬</span>
                            <span style="font-size: 14px;">Open Chat</span>
                        </button>
                        <button class="btn-secondary" style="height: auto; padding: 1rem; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 24px; color: #ff6b35;">📅</span>
                            <span style="font-size: 14px;">View Calendar</span>
                        </button>
                        <button class="btn-secondary" style="height: auto; padding: 1rem; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 24px; color: #ff6b35;">💵</span>
                            <span style="font-size: 14px;">Track Commission</span>
                        </button>
                    </div>
                </div>
                
                <!-- Recent Activity Feed -->
                <div>
                    <h2 style="color: white; margin-bottom: 1rem; font-size: 20px; font-weight: 600;">Recent Activity Feed</h2>
                    <div class="card" style="padding: 0; overflow: hidden;">
                        <table>
                            <thead>
                                <tr>
                                    <th>Activity</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                    <th class="text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="color: white;">Maria Dela Santos viewed Listing</td>
                                    <td><span class="badge badge-orange">Active</span></td>
                                    <td style="color: white;">3</td>
                                    <td class="text-right" style="color: #9ca3af;">10:35</td>
                                </tr>
                                <tr>
                                    <td style="color: white;">New Lead Added</td>
                                    <td><span class="badge badge-blue">New</span></td>
                                    <td style="color: white;">1</td>
                                    <td class="text-right" style="color: #9ca3af;">09:12</td>
                                </tr>
                                <tr>
                                    <td style="color: white;">Viewing scheduled</td>
                                    <td><span class="badge badge-green">Confirmed</span></td>
                                    <td style="color: white;">16</td>
                                    <td class="text-right" style="color: #9ca3af;">10:25</td>
                                </tr>
                                <tr>
                                    <td style="color: white;">Viewing scheduled for Archipelago</td>
                                    <td><span class="badge badge-yellow">Pending</span></td>
                                    <td style="color: white;">3</td>
                                    <td class="text-right" style="color: #9ca3af;">09:35</td>
                                </tr>
                                <tr>
                                    <td style="color: white;">Digital Logs Lists & Builds</td>
                                    <td><span class="badge badge-gray">Complete</span></td>
                                    <td style="color: white;">8</td>
                                    <td class="text-right" style="color: #9ca3af;">02:35</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <!-- Right Panel -->
        <div style="width: 340px; background-color: #0a0e1a; border-left: 1px solid #1a1f2e; overflow-y: auto;">
            <div style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem;">
                <!-- Agent Profile -->
                <div class="card">
                    <div style="display: flex; gap: 1rem; margin-bottom: 0.75rem;">
                        <div class="avatar">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" alt="Juan">
                        </div>
                        <div style="flex: 1;">
                            <h3 style="color: white; margin-bottom: 0.25rem;">Juan Dela Cruz</h3>
                            <div style="display: flex; align-items: center; gap: 0.25rem;">
                                <span style="color: #ff6b35;">⭐</span>
                                <span style="color: white;">4.8</span>
                                <span style="color: #9ca3af; font-size: 14px; margin-left: 0.25rem;">(92 reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div style="color: #9ca3af; font-size: 14px;">Senior Broker Agent</div>
                </div>

                <!-- Payout Tracker -->
                <div class="card" style="background: linear-gradient(135deg, #1a1f2e, #151b2b);">
                    <h3 style="color: white; margin-bottom: 1rem; font-size: 16px; font-weight: 600;">Payout Tracker</h3>
                    
                    <div style="margin-bottom: 1.25rem;">
                        <div style="color: #9ca3af; font-size: 14px; margin-bottom: 0.5rem;">Total Payout Pending</div>
                        <div style="color: #ff6b35; font-size: 32px; font-weight: 700;">₱ 385,000</div>
                    </div>
                    
                    <div style="margin-bottom: 1.25rem;">
                        <div style="color: #9ca3af; font-size: 14px; margin-bottom: 0.5rem;">YTD Commission Earned</div>
                        <div style="color: white; font-size: 24px; font-weight: 600;">₱ 1,286,666</div>
                    </div>
                    
                    <div style="padding-top: 1rem; border-top: 1px solid #1a1f2e;">
                        <h4 style="color: #ff6b35; margin-bottom: 0.75rem;">Payout Logs & Splits</h4>
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <div style="display: flex; justify-content: space-between; font-size: 14px;">
                                <span style="color: #9ca3af;">₱ 138,200 (100% Share)</span>
                                <span style="color: #6b7280;">Sept 04</span>
                            </div>
                            <div style="color: #9ca3af; font-size: 14px;">Arrange for double blend</div>
                        </div>
                    </div>
                </div>

                <!-- Management Tools -->
                <div class="card">
                    <h3 style="color: white; margin-bottom: 1rem; font-size: 16px; font-weight: 600;">Management Tools</h3>
                    
                    <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                        <button style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; background-color: #1a1f2e; border: none; border-radius: 0.5rem; cursor: pointer;">
                            <div style="display: flex; align-items: center; gap: 0.75rem;">
                                <div style="width: 40px; height: 40px; background-color: rgba(255, 107, 53, 0.2); border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 20px;">📈</div>
                                <span style="color: white; font-size: 14px;">New Deal Management</span>
                            </div>
                            <span class="badge badge-orange">3</span>
                        </button>
                        
                        <button style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; background-color: #1a1f2e; border: none; border-radius: 0.5rem; cursor: pointer;">
                            <div style="display: flex; align-items: center; gap: 0.75rem;">
                                <div style="width: 40px; height: 40px; background-color: rgba(96, 165, 250, 0.2); border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 20px;">📝</div>
                                <span style="color: white; font-size: 14px;">View PSAs</span>
                            </div>
                            <span class="badge badge-blue">7</span>
                        </button>
                        
                        <button style="width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; background-color: #1a1f2e; border: none; border-radius: 0.5rem; cursor: pointer;">
                            <div style="display: flex; align-items: center; gap: 0.75rem;">
                                <div style="width: 40px; height: 40px; background-color: rgba(74, 222, 128, 0.2); border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 20px;">📊</div>
                                <span style="color: white; font-size: 14px;">Access Reports</span>
                            </div>
                        </button>
                    </div>
                </div>

                <!-- Documents -->
                <div class="card">
                    <h3 style="color: white; margin-bottom: 1rem; font-size: 16px; font-weight: 600;">Documents</h3>
                    <div style="display: flex; gap: 0.75rem;">
                        <div style="width: 40px; height: 40px; background-color: #1a1f2e; border-radius: 0.25rem; display: flex; align-items: center; justify-content: center; font-size: 20px;">📄</div>
                        <div style="flex: 1;">
                            <div style="color: white; font-size: 14px; margin-bottom: 0.25rem;">Sales Detailed</div>
                            <div style="color: #9ca3af; font-size: 12px;">On view / On print</div>
                        </div>
                        <div style="color: #9ca3af; font-size: 12px;">1:12:17</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderProfile() {
    return `
        <div style="flex: 1; overflow-y: auto; background-color: #0a0e1a;">
            <div style="padding: 2rem; max-width: 80rem;">
                <h1 style="color: white; margin-bottom: 2rem; font-size: 36px; font-weight: 700;">Profile Management</h1>
                
                <!-- Public Profile Details -->
                <div class="card" style="margin-bottom: 1.5rem;">
                    <h2 style="color: white; margin-bottom: 1.5rem; font-size: 20px; font-weight: 600;">Public Profile Details</h2>
                    
                    <div style="display: grid; grid-template-columns: auto 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
                        <div>
                            <label class="label">Professional Photo</label>
                            <div style="position: relative;">
                                <div class="avatar" style="width: 128px; height: 128px;">
                                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" alt="Profile">
                                </div>
                                <button style="position: absolute; bottom: 0; right: 0; width: 40px; height: 40px; background-color: #ff6b35; border: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer;">📤</button>
                            </div>
                        </div>
                        
                        <div style="display: flex; flex-direction: column; gap: 1rem;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                                <div>
                                    <label class="label">First Name</label>
                                    <input type="text" class="input" value="Juan">
                                </div>
                                <div>
                                    <label class="label">Last Name</label>
                                    <input type="text" class="input" value="Dela Cruz">
                                </div>
                            </div>
                            
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                                <div>
                                    <label class="label">Email Address</label>
                                    <input type="email" class="input" value="juan.delacruz@brokerrph.com">
                                </div>
                                <div>
                                    <label class="label">Phone Number</label>
                                    <input type="text" class="input" value="+63 917 123 4567">
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <label class="label">Professional Bio</label>
                        <textarea class="input">Experienced real estate broker specializing in luxury properties in Metro Manila. Over 10 years of experience helping clients find their dream homes.</textarea>
                    </div>
                </div>

                <!-- Licensing & Compliance -->
                <div class="card" style="margin-bottom: 1.5rem;">
                    <h2 style="color: white; margin-bottom: 1.5rem; font-size: 20px; font-weight: 600;">Licensing & Compliance</h2>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
                        <div>
                            <label class="label">License Number</label>
                            <input type="text" class="input" value="PRC-LIC-2015-045821">
                        </div>
                        <div>
                            <label class="label">Expiration Date</label>
                            <input type="date" class="input" value="2026-06-30">
                        </div>
                    </div>
                    
                    <div style="padding: 1rem; background-color: #1a1f2e; border-radius: 0.5rem; display: flex; gap: 0.75rem; margin-bottom: 1rem;">
                        <span style="color: #4ade80; font-size: 24px;">✓</span>
                        <div>
                            <div style="color: white;">Compliance Status: Active</div>
                            <div style="color: #9ca3af; font-size: 14px;">All required documents are up to date</div>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
                        <div style="padding: 1rem; background-color: #1a1f2e; border-radius: 0.5rem; text-align: center;">
                            <span style="color: #4ade80; font-size: 20px;">✓</span>
                            <div style="color: white; font-size: 14px; margin: 0.5rem 0 0.25rem;">PRC License</div>
                            <div style="color: #9ca3af; font-size: 12px;">Verified</div>
                        </div>
                        <div style="padding: 1rem; background-color: #1a1f2e; border-radius: 0.5rem; text-align: center;">
                            <span style="color: #4ade80; font-size: 20px;">✓</span>
                            <div style="color: white; font-size: 14px; margin: 0.5rem 0 0.25rem;">DTI Registration</div>
                            <div style="color: #9ca3af; font-size: 12px;">Verified</div>
                        </div>
                        <div style="padding: 1rem; background-color: #1a1f2e; border-radius: 0.5rem; text-align: center;">
                            <span style="color: #4ade80; font-size: 20px;">✓</span>
                            <div style="color: white; font-size: 14px; margin: 0.5rem 0 0.25rem;">BIR Registration</div>
                            <div style="color: #9ca3af; font-size: 12px;">Verified</div>
                        </div>
                    </div>
                </div>

                <!-- Review Management -->
                <div class="card" style="margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                        <h2 style="color: white; font-size: 20px; font-weight: 600;">Review Management</h2>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="color: #ff6b35;">⭐</span>
                            <span style="color: white;">4.8</span>
                            <span style="color: #9ca3af;">(92 reviews)</span>
                        </div>
                    </div>
                    
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        ${[
                            { name: 'Maria Dela Santos', rating: 5, date: '2 days ago', comment: 'Juan was extremely professional and helped us find our dream home! Highly recommended.' },
                            { name: 'Carlos Reyes', rating: 5, date: '1 week ago', comment: 'Great service and very knowledgeable about the Metro Manila market.' },
                            { name: 'Ana Gonzales', rating: 4, date: '2 weeks ago', comment: 'Very responsive and patient throughout the entire process.' }
                        ].map(review => `
                            <div style="padding: 1rem; background-color: #1a1f2e; border-radius: 0.5rem;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                    <div>
                                        <div style="color: white; margin-bottom: 0.25rem;">${review.name}</div>
                                        <div style="display: flex; gap: 0.25rem; margin-bottom: 0.5rem;">
                                            ${'⭐'.repeat(review.rating)}
                                            <span style="color: #9ca3af; font-size: 14px; margin-left: 0.5rem;">${review.date}</span>
                                        </div>
                                    </div>
                                    <div style="display: flex; gap: 0.5rem;">
                                        <button class="btn-ghost btn-sm">Reply</button>
                                        <button class="btn-ghost btn-sm">🚩</button>
                                    </div>
                                </div>
                                <p style="color: #9ca3af; font-size: 14px;">${review.comment}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Save Button -->
                <div style="display: flex; justify-content: flex-end;">
                    <button class="btn btn-primary" style="padding: 0.75rem 2rem;">Save Changes</button>
                </div>
            </div>
        </div>
    `;
}

// Simplified placeholders for other screens
function renderClients() {
    return `<div style="flex: 1; padding: 2rem; background-color: #0a0e1a;"><h1 style="color: white; font-size: 36px; font-weight: 700;">Clients CRM</h1><p style="color: #9ca3af; margin-top: 1rem;">Client management coming soon...</p></div>`;
}

function renderListings() {
    return `<div style="flex: 1; padding: 2rem; background-color: #0a0e1a;"><h1 style="color: white; font-size: 36px; font-weight: 700;">Listings Hub</h1><p style="color: #9ca3af; margin-top: 1rem;">Property listings management coming soon...</p></div>`;
}

function renderViewingCalendar() {
    return `<div style="flex: 1; padding: 2rem; background-color: #0a0e1a;"><h1 style="color: white; font-size: 36px; font-weight: 700;">Viewing Calendar</h1><p style="color: #9ca3af; margin-top: 1rem;">Viewing schedule management coming soon...</p></div>`;
}

function renderCommissions() {
    return `<div style="flex: 1; padding: 2rem; background-color: #0a0e1a;"><h1 style="color: white; font-size: 36px; font-weight: 700;">Commissions</h1><p style="color: #9ca3af; margin-top: 1rem;">Commission tracking coming soon...</p></div>`;
}

function renderCalendar() {
    return `<div style="flex: 1; padding: 2rem; background-color: #0a0e1a;"><h1 style="color: white; font-size: 36px; font-weight: 700;">Personal Calendar</h1><p style="color: #9ca3af; margin-top: 1rem;">Calendar management coming soon...</p></div>`;
}

function renderDocuments() {
    return `<div style="flex: 1; padding: 2rem; background-color: #0a0e1a;"><h1 style="color: white; font-size: 36px; font-weight: 700;">Document Vault</h1><p style="color: #9ca3af; margin-top: 1rem;">Document management coming soon...</p></div>`;
}
