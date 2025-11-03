# Firestore Security Rules Setup

## Development vs Production Rules

This project uses different Firestore security rules for development and production:

### Files:
- `firestore.rules` - **PRODUCTION RULES** (strict, secure)
- `firestore.dev.rules` - **DEVELOPMENT RULES** (relaxed for testing)
- `firestore.prod.rules` - Backup copy of production rules

### Configuration:
- `firebase.json` - Uses `firestore.rules` (production)
- `firebase.dev.json` - Uses `firestore.dev.rules` (development)

### Development Rules (firestore.dev.rules):
- ⚠️ **UNSAFE FOR PRODUCTION** - Very permissive
- Allows any signed-in user to access most data
- No email verification required
- No ISU email domain restrictions
- Used only for local development testing

### Production Rules (firestore.rules):
- ✅ **SECURE** - Proper access controls
- Requires email verification for most operations
- Restricts to @ilstu.edu email domains
- Strict ownership and participant checks
- Used for production deployment

## Usage:

**Development:**
```bash
npm run dev  # Uses firebase.dev.json with relaxed rules
```

**Production:**
```bash
firebase deploy  # Uses firebase.json with strict rules
```

## ⚠️ IMPORTANT:
Never deploy the development rules to production!
The development rules would allow unauthorized access to user data.