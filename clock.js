 // Clock
    function updateClock() {
      const now = new Date();
      document.getElementById("clock").innerText = now.toLocaleTimeString();
    }
    setInterval(updateClock, 1000);
    updateClock();

    // Countdown
    let timer;
    function startCountdown() {
      clearInterval(timer);
      const target = new Date(document.getElementById("targetTime").value);

      timer = setInterval(() => {
        const now = new Date();
        const diff = target - now;
        if (diff <= 0) {
          document.getElementById("countdown").innerText = "⏳ Time's up!";
          clearInterval(timer);
          return;
        }
        const hrs = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById("countdown").innerText = `${hrs}h ${mins}m ${secs}s`;
      }, 1000);
    }
  