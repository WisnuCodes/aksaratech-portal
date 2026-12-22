// Aksara Tech System & Production Configuration
// Centralized configuration for maintenance mode and rate limiting

export const SYSTEM_CONFIG = {
  // Toggle Maintenance Mode (HTTP 503 Service Unavailable)
  // Set to true during major database migrations or server maintenance
  MAINTENANCE_MODE: false,

  MAINTENANCE_REASON: "Pemeliharaan terjadwal & peningkatan performa infrastruktur sistem.",

  // Rate Limiting Protection (HTTP 429 Too Many Requests)
  RATE_LIMITING: {
    ENABLED: true,
    MAX_ATTEMPTS: 5,        // Max allowed submissions
    WINDOW_SECONDS: 15,     // Within 15 seconds window
    COOLDOWN_SECONDS: 30    // Cooldown duration
  }
};

