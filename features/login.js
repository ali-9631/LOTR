const MAX_ATTEMPTS = 3;
const LOCK_DURATION = 60 * 1000;

const ATTEMPTS_KEY = "lotrIncorrectAttempts";
const LOCK_KEY = "lotrLockUntil";

// Check credentials and manage login attempts.
export function onLogin(username, password) {
  const now = Date.now();

  const attempts = Number(sessionStorage.getItem(ATTEMPTS_KEY) || "0");

  const lockUntil = Number(sessionStorage.getItem(LOCK_KEY) || "0");

  // 1. Check whether the account is currently locked.
  if (now < lockUntil) {
    const remainingTime = Math.ceil((lockUntil - now) / 1000);

    return {
      success: false,
      message: `🧙‍♂️ YOU SHALL NOT PASS! Try again in ${remainingTime} seconds.`,
    };
  }

  // 2. Reset attempts if the lock has expired.
  if (lockUntil && now >= lockUntil) {
    sessionStorage.removeItem(ATTEMPTS_KEY);
    sessionStorage.removeItem(LOCK_KEY);
  }

  // 3. Check credentials.
  const validCredentials = password.toLowerCase() === "mellon";

  if (validCredentials) {
    sessionStorage.setItem("lotrLoggedIn", "true");
    sessionStorage.setItem("lotrUsername", username);

    sessionStorage.removeItem(ATTEMPTS_KEY);
    sessionStorage.removeItem(LOCK_KEY);

    return {
      success: true,
      message: "Logged in successfully!",
    };
  }

  // 4. Increment failed attempts.
  const nextAttempts = attempts + 1;

  sessionStorage.setItem(ATTEMPTS_KEY, String(nextAttempts));

  // 5. Lock for one minute after the maximum attempts.
  if (nextAttempts >= MAX_ATTEMPTS) {
    const newLockUntil = Date.now() + LOCK_DURATION;

    sessionStorage.setItem(LOCK_KEY, String(newLockUntil));

    return {
      success: false,
      message: "🧙‍♂️ YOU SHALL NOT PASS! Login locked for 60 seconds.",
    };
  }

  return {
    success: false,
    message: `👁️ Incorrect password. ${
      MAX_ATTEMPTS - nextAttempts
    } attempt(s) remaining.`,
  };
}
