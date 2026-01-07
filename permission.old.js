// Permission window script
document.addEventListener('DOMContentLoaded', function() {
  const giveAccessBtn = document.getElementById('giveAccessBtn');
  const denyBtn = document.getElementById('denyBtn');

  // Give Access button
  giveAccessBtn.addEventListener('click', function() {
    // Permission is now granted automatically via manifest user gesture
    chrome.storage.local.set({
      connected: true,
      timestamp: Date.now()
    }, function() {
      console.log('Access granted and stored');

      // Show success message briefly
      document.body.innerHTML = `
        <div class="app-container" style="justify-content: center; background-color: #f0fdf4;">
          <div class="text-center">
            <div class="permission-badge" style="background-color: #dcfce7; border-color: #4ade80; color: #166534; margin-bottom: 1rem;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6L9 17l-5-5"></path>
              </svg>
            </div>
            <h2 style="color: #166534;">Access Granted!</h2>
            <p class="subtitle" style="margin: 0 auto;">Connecting to Rialo...</p>
          </div>
        </div>
      `;

      // Close window after 1 second
      setTimeout(function() {
        window.close();
      }, 1000);
    });
  });

  // Deny Access button
  denyBtn.addEventListener('click', function() {
    denyAccess();
  });

  function denyAccess() {
    // Store denied status
    chrome.storage.local.set({ connected: false }, function() {
      console.log('Access denied');

      // Show denied message briefly
      document.body.innerHTML = `
        <div class="app-container" style="justify-content: center; background-color: #fef2f2;">
          <div class="text-center">
            <div class="permission-badge" style="background-color: #fee2e2; border-color: #f87171; color: #991b1b; margin-bottom: 1rem;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            </div>
            <h2 style="color: #991b1b;">Access Denied</h2>
            <p class="subtitle" style="margin: 0 auto;">Closing window...</p>
          </div>
        </div>
      `;

      // Close all popups after 800ms
      setTimeout(function() {
        window.close();
      }, 800);
    });
  }
});

