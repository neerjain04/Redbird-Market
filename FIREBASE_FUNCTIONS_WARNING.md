# Firebase Functions Migration Issues

## CRITICAL PRODUCTION RISK ⚠️

The current changes include migrating Firebase Functions from v1 to v2. This can break production:

### Issues:
1. **functions/index.js**: Changed from `functions.auth.user().onCreate` to `beforeUserCreated`
2. **functions/stripe-endpoints.js**: Changed from `functions.https.onCall` to v2 `onCall`
3. **Deployment compatibility**: V2 functions have different deployment requirements

### Production Impact:
- Existing deployed functions may stop working
- V2 functions require different IAM permissions
- Auth triggers work differently in V2

### Recommendation:
- Keep Functions V1 for production stability
- Only migrate to V2 after thorough testing
- Use feature flags for gradual migration