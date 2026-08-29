# 🧪 Auth Module Testing Guide

## ✅ Environment Verification

Your `.env.local` is configured with:
- ✅ **Google Client ID**: `177257674218-e1vibb8d63s9p5a68ie4f0c34q52p2rn.apps.googleusercontent.com`
- ✅ **Backend API Base**: `http://localhost:4000/api`
- ✅ **Frontend Running**: `http://localhost:3001/`

---

## 🎯 Testing Checklist

### **1. Frontend Load & UI Verification**

**Test:** Open the frontend in your browser
```
URL: http://localhost:3001/
```

**Expected Results:**
- ✅ Page loads without errors (check browser console)
- ✅ Login page displays with:
  - "Login" heading
  - "Login with Google" button (green)
  - Email ID input field
  - Password input field
  - "Login" button (green)
  - "or sign up through email" divider
  - Footer message

**Pass/Fail:** ______

---

### **2. Google OAuth Button Test**

**Test:** Click "Login with Google" button

**Expected Results:**
- ✅ Google OAuth dialog opens (or redirect if already signed in)
- ✅ Google dialog shows your Google account
- ✅ No JavaScript errors in console

**If You See:**
- ❌ Console errors about credentials
  - Check if `REACT_APP_GOOGLE_CLIENT_ID` is correct
  - Verify Google OAuth is enabled for your client ID
  - Check CORS settings on Google Cloud Console

**Pass/Fail:** ______

---

### **3. Authentication Flow Test**

**Test:** Complete Google OAuth login

**Steps:**
1. Click "Login with Google"
2. Select or sign in with your Google account
3. Approve permissions (if prompted)

**Expected Results:**
- ✅ Page redirects to dashboard (`http://localhost:3001/dashboard`)
- ✅ Dashboard displays with:
  - Header showing: ReachInbox logo
  - User avatar (from Google)
  - User name
  - User email
  - Logout button
  - Welcome message

**If You See:**
- ❌ "Configuration Error: Google Client ID is not configured"
  - Ensure `.env.local` is in the root of the frontend folder
  - Restart the dev server: `npm run dev`

- ❌ CORS error from backend
  - Backend must have CORS enabled for `http://localhost:3001`
  - Check backend CORS configuration

- ❌ 401 Unauthorized when calling backend
  - Backend auth endpoint might be returning error
  - Check backend logs at `http://localhost:4000/api/auth/google`

**Pass/Fail:** ______

---

### **4. Dashboard Display Test**

**Test:** Verify dashboard user information

**Expected Results:**
- ✅ User avatar displays correctly
- ✅ User name displays (from Google profile)
- ✅ User email displays
- ✅ Header is sticky (stays at top when scrolling)

**Pass/Fail:** ______

---

### **5. Logout Test**

**Test:** Click the "Logout" button

**Expected Results:**
- ✅ Page redirects back to login page (`http://localhost:3001/login`)
- ✅ Session is cleared
- ✅ No errors in console

**API Call:** `POST /api/auth/logout`

**Pass/Fail:** ______

---

### **6. Protected Route Test**

**Test:** Try to access dashboard without logging in

**Steps:**
1. Clear browser cookies/session
2. Open `http://localhost:3001/dashboard` directly
3. Or logout and try to visit dashboard

**Expected Results:**
- ✅ Redirects to login page automatically
- ✅ Shows loading spinner briefly during auth check
- ✅ No manual redirect needed

**Pass/Fail:** ______

---

### **7. Token Refresh Test**

**Test:** Verify token refresh works (advanced)

**Steps:**
1. Login successfully
2. Open browser DevTools (F12 → Network tab)
3. Wait 30+ minutes or:
   - Manually expire the token in backend
   - Make an API call after token expires

**Expected Results:**
- ✅ When token expires, app automatically refreshes via `POST /api/auth/refresh`
- ✅ Uses HttpOnly cookie (not visible in Network tab)
- ✅ User stays logged in seamlessly
- ✅ No "please login again" message

**API Calls:**
- Request: `POST /api/auth/refresh` (with credentials: include)
- Response: New accessToken + user data

**Pass/Fail:** ______

---

### **8. Error Handling Tests**

#### **Test 8a: Invalid Google Token**

**Trigger:**
- Manipulate the Google token before sending
- Or use an expired/invalid token

**Expected Results:**
- ✅ Backend returns error: `401 Unauthorized: Failed to verify Google OAuth token`
- ✅ Frontend displays error message on login page
- ✅ User can retry login

**Pass/Fail:** ______

#### **Test 8b: Network Error**

**Trigger:**
- Stop backend server
- Try to login

**Expected Results:**
- ✅ Frontend shows error: "Login failed. Please try again."
- ✅ No crash or infinite spinner
- ✅ User can retry

**Pass/Fail:** ______

#### **Test 8c: Invalid Refresh Token**

**Trigger:**
- Clear refresh token from cookies
- Try to make an API call

**Expected Results:**
- ✅ Backend returns `401 Unauthorized: Invalid refresh token`
- ✅ Frontend redirects to login page
- ✅ User can login again

**Pass/Fail:** ______

---

### **9. Browser Console Check**

**Test:** Open DevTools console (F12)

**Expected Results:**
- ✅ No red errors
- ✅ Only info/warning logs from libraries
- ✅ No warnings about missing dependencies

**Common Safe Messages:**
```
- [vite] server restarted (normal during dev)
- Google Gsi (Google Sign-In library logs - normal)
- Tailwind warnings (normal)
```

**Pass/Fail:** ______

---

### **10. API Endpoints Verification**

Use Postman or curl to verify backend is working:

#### **Test Login Endpoint**

```bash
POST http://localhost:4000/api/auth/google
Content-Type: application/json

{
  "idToken": "<GOOGLE_ID_TOKEN>"
}
```

**Expected Response (200 OK):**
```json
{
  "message": "Authentication successful",
  "accessToken": "eyJhbGciOi...",
  "user": {
    "id": "...",
    "email": "user@gmail.com",
    "name": "User Name",
    "avatarUrl": "https://...",
    "googleSubject": "..."
  }
}
```

**Pass/Fail:** ______

#### **Test Refresh Endpoint**

```bash
POST http://localhost:4000/api/auth/refresh
Content-Type: application/json
Cookie: refreshToken=<YOUR_REFRESH_TOKEN>

{}
```

**Expected Response (200 OK):**
```json
{
  "accessToken": "eyJhbGciOi...",
  "user": { ... }
}
```

**Pass/Fail:** ______

#### **Test Get Current User**

```bash
GET http://localhost:4000/api/auth/me
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

**Expected Response (200 OK):**
```json
{
  "user": {
    "id": "...",
    "email": "user@gmail.com",
    "name": "User Name",
    "googleSubject": "..."
  }
}
```

**Pass/Fail:** ______

#### **Test Logout Endpoint**

```bash
POST http://localhost:4000/api/auth/logout
Content-Type: application/json
Cookie: refreshToken=<YOUR_REFRESH_TOKEN>

{}
```

**Expected Response (200 OK):**
```json
{
  "message": "Successfully logged out"
}
```

**Pass/Fail:** ______

---

## 📊 Network Tab Inspection

Open DevTools → Network tab and perform login

**Expected Requests:**

1. **POST /api/auth/google**
   - Status: ✅ 200
   - Body: `{ "idToken": "..." }`
   - Response: `{ "accessToken": "...", "user": {...} }`
   - Cookies: 🍪 refreshToken (HttpOnly)

2. **Any subsequent API call**
   - Header: `Authorization: Bearer <accessToken>`
   - If 401: Auto-retry with new token from refresh

---

## 🔍 Common Issues & Solutions

### **Issue 1: "Google Client ID is not configured"**
**Solution:**
```bash
1. Check .env.local file exists
2. Verify REACT_APP_GOOGLE_CLIENT_ID is set
3. Restart dev server: npm run dev
4. Clear browser cache (Ctrl+Shift+Delete)
```

### **Issue 2: CORS Error from Backend**
**Solution:**
```bash
1. Verify backend has CORS enabled
2. Check CORS allows: http://localhost:3001
3. Restart backend server
```

### **Issue 3: Google OAuth Dialog Doesn't Open**
**Solution:**
```bash
1. Check Google Client ID is correct
2. Verify Client ID in Google Cloud Console
3. Check that Authorized JavaScript origins includes:
   - http://localhost:3001
   - http://localhost:3000
```

### **Issue 4: "Failed to verify Google OAuth token"**
**Solution:**
```bash
1. Token might be expired
2. Try logging in again with fresh token
3. Check backend logs for exact error
```

---

## ✅ Final Verification

**All tests passed?** 
- [ ] Yes - Auth module is working correctly!
- [ ] No - Note which tests failed above ↑

**If failed, check:**
1. Backend is running on `http://localhost:4000`
2. Frontend is running on `http://localhost:3001`
3. `.env.local` has correct values
4. Browser console for specific errors
5. Backend logs for API errors

---

## 🚀 Next Steps

Once all tests pass:
1. Dashboard module can be developed
2. Email scheduling features can be added
3. Email list views can be implemented
4. Rate limiting and advanced features can be added

**Testing completed on**: ___________
**Tester name**: ___________
**Overall status**: 🟢 All Passing / 🟡 Some Issues / 🔴 Critical Errors
