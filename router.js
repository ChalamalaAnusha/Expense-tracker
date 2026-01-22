
function login() {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  }
  
  
  function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
  }
  
  
  function goToDashboard() {
    window.location.href = "dashboard.html";
  }
  
  function goToAddTransaction() {
    window.location.href = "add-transaction.html";
  }
  
  function goToCategories() {
    window.location.href = "categories.html";
  }
  
  
  function goBack() {
    window.history.back();
  }
  

  function protectPage() {
    if (!localStorage.getItem("loggedIn")) {
      window.location.href = "index.html";
    }
  }