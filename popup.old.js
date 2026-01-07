// Popup main script
document.addEventListener('DOMContentLoaded', function() {
  const connectBtn = document.getElementById('connectBtn');

  if (connectBtn) {
    connectBtn.addEventListener('click', showPermissionUI);
  }

  // Check if already connected
  chrome.storage.local.get(['connected'], function(result) {
    if (result.connected) {
      updateUIConnected();
    }
  });
});

function showPermissionUI() {
  const mainContent = document.getElementById('main-content');
  mainContent.innerHTML = `
    <div class="permission-badge" style="background-color: #fef9c3; border-color: #facc15; color: #854d0e; margin-top: 0.5rem;">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 15V17M6 21H18A2 2 0 0 0 20 19V13A2 2 0 0 0 18 11H6A2 2 0 0 0 4 13V19A2 2 0 0 0 6 21ZM16 11V7A4 4 0 0 0 8 7V11H16Z"></path>
      </svg>
    </div>

    <h2 style="font-size: 1.25rem;">Permission Request</h2>
    <p class="subtitle" style="margin-bottom: 1rem;">Securely grant access to the current tab to use Rialo.</p>

    <ul class="permission-list">
      <li class="permission-item">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
        <span>Read and modify data on the active tab</span>
      </li>
    </ul>

    <div class="btn-group" style="margin-top: auto; padding-bottom: 1rem;">
      <button id="denyBtn" class="btn btn-outline">Deny</button>
      <button id="giveAccessBtn" class="btn btn-primary">Give Access</button>
    </div>
  `;

  // Attach new listeners
  document.getElementById('denyBtn').addEventListener('click', function() {
    location.reload(); // Go back to welcome
  });

  document.getElementById('giveAccessBtn').addEventListener('click', function() {
    // Permission is now granted automatically via manifest user gesture
    chrome.storage.local.set({ connected: true, timestamp: Date.now() }, function() {
      showSuccessAndConnect();
    });
  });
}

function showSuccessAndConnect() {
  const mainContent = document.getElementById('main-content');
  mainContent.innerHTML = `
    <div style="text-align: center; padding: 1rem 0;">
      <div class="permission-badge" style="background-color: #dcfce7; border-color: #4ade80; color: #166534;">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
      </div>
      <h2 style="color: #166534; font-size: 1.25rem;">Access Granted!</h2>
      <p class="subtitle">Connecting to Rialo...</p>
    </div>
  `;
  setTimeout(updateUIConnected, 1000);
}

function updateUIConnected() {
  const mainContent = document.getElementById('main-content');
  mainContent.innerHTML = `
    <div class="card" style="margin-top: 0.5rem;">
      <div class="status-badge">
        <svg style="margin-right: 4px;" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6L9 17l-5-5"/>
        </svg>
        <span>Connected</span>
      </div>
      
      <div style="margin-bottom: 1.25rem;">
        <div class="label">Wallet Address</div>
        <div class="value">0x1234...5678</div>
      </div>
      
      <div>
        <div class="label">Available Balance</div>
        <div class="balance-value">0.00 RIA</div>
      </div>
    </div>
    
    <button id="disconnectBtn" class="btn btn-outline" style="margin-top: auto; margin-bottom: 0.5rem;">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
        <line x1="12" y1="2" x2="12" y2="12"></line>
      </svg>
      <span>Disconnect Wallet</span>
    </button>
  `;

  document.getElementById('disconnectBtn').addEventListener('click', function() {
    chrome.storage.local.set({ connected: false }, function() {
      location.reload();
    });
  });
}

