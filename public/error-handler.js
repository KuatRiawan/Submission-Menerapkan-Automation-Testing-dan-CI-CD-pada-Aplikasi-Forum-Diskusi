window.addEventListener('error', function(event) {
  document.body.innerHTML = '<div style="color:red;padding:20px;background:white;z-index:9999;position:absolute;top:0;left:0;"><h1>Error!</h1><pre>' + event.error.stack + '</pre></div>';
});
window.addEventListener('unhandledrejection', function(event) {
  document.body.innerHTML = '<div style="color:red;padding:20px;background:white;z-index:9999;position:absolute;top:0;left:0;"><h1>Unhandled Promise Rejection!</h1><pre>' + event.reason + '</pre></div>';
});
