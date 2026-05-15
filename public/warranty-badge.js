(function() {
  // DuoTech Warranty Badge Script
  // Usage: <script src="https://ezgroup.vn/warranty-badge.js" data-domain="myshop.vn" data-theme="dark" async></script>

  const script = document.currentScript;
  const domain = script.getAttribute('data-domain') || window.location.hostname;
  const theme = script.getAttribute('data-theme') || 'light';
  
  const createBadge = () => {
    const badge = document.createElement('div');
    badge.id = 'duotech-warranty-badge';
    
    // Styles
    const bgColor = theme === 'dark' ? '#0f172a' : '#ffffff';
    const textColor = theme === 'dark' ? '#f8fafc' : '#0f172a';
    const borderColor = theme === 'dark' ? '#1e293b' : '#e2e8f0';
    
    badge.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 10px 16px;
      background: ${bgColor};
      color: ${textColor};
      border: 1px solid ${borderColor};
      border-radius: 12px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      z-index: 999999;
      display: flex;
      items-center;
      gap: 8px;
      transition: transform 0.2s ease;
    `;
    
    badge.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: #10b981"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
      <span>Bảo hành bởi DuoTech</span>
    `;
    
    badge.onmouseover = () => badge.style.transform = 'translateY(-2px)';
    badge.onmouseout = () => badge.style.transform = 'translateY(0)';
    
    badge.onclick = () => {
      window.open(`https://ezgroup.vn/client/login?domain=${domain}`, '_blank');
    };
    
    document.body.appendChild(badge);
  };

  if (document.readyState === 'complete') {
    createBadge();
  } else {
    window.addEventListener('load', createBadge);
  }
})();
