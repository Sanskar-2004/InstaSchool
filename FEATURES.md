# InstaSchool - New Features & Updates

## ✨ Features Added

### 1. **Dark Mode / Light Mode Toggle** 🌓
- Added theme switching capability on the Home screen
- Toggle button in the top-right corner (sun/moon icon)
- Theme preference is persisted to device storage using AsyncStorage
- Works across all pages automatically via ThemeContext
- **Colors in Dark Mode:**
  - Background: `#1A1A2E` (dark navy)
  - Cards: `#16213E` (darker blue-gray)
  - Text: `#FFFFFF` (white)

### 2. **Pulse Dashboard (Stats)** 📊
- **Component:** `DashboardStats.jsx`
- Displays 4 summary cards in a 2x2 grid:
  - Today's Attendance: 95%
  - Staff Absent: 3
  - Fees Collected: ₹5,000
  - Pending Leaves: 4
- Cards have subtle shadows and bold numbers
- Uses hardcoded JSON for easy API integration later

### 3. **Staff Leave Approvals (HR Lite)** 📋
- **Component:** `LeaveApprovalList.jsx`
- Displays pending leave requests from teachers
- Each item shows: Staff Name, Date Range, and Reason
- Two buttons per request: **Approve** (Green) and **Reject** (Red)
- Clicking removes the item and logs decision to console
- Compact, clean UI with alert confirmation

### 4. **Broadcast Circular (Communication)** 📢
- **Component:** `SendCircular.jsx`
- Form with three fields:
  - **Title** (text input)
  - **Audience** (dropdown: All, Parents, Teachers)
  - **Message** (multi-line text area)
- Submit button is disabled until a message is entered
- Shows success alert with recipient audience on submit
- Resets form after sending

### 5. **Student Lookup (Quick Search)** 🔍
- **Component:** `StudentLookup.jsx`
- Search bar placeholder: "Enter Student Name or ID"
- Real-time filtering as user types
- Results show: Student Name, ID, Class/Section
- **Call Parent** icon button (phone icon) on each result
- Mock data with 5 students for testing

---

## 🏗️ Architecture Changes

### New Files Created:
1. **`app/ThemeContext.js`** - React Context for theme management
2. **`app/components/DashboardStats.jsx`** - Stats cards component
3. **`app/components/LeaveApprovalList.jsx`** - Leave approvals component
4. **`app/components/SendCircular.jsx`** - Broadcast form component
5. **`app/components/StudentLookup.jsx`** - Student search component

### Updated Files:
1. **`app/_layout.jsx`** - Wrapped with ThemeProvider
2. **`app/index.jsx`** - Added dark mode toggle button
3. **`app/principal_page.jsx`** - Integrated all 5 new components into main dashboard
4. **`package.json`** - Added `@react-native-async-storage/async-storage` dependency

---

## 🔧 Setup Instructions

### 1. Install Dependencies
```powershell
cd 'c:\Users\sansk\OneDrive\Desktop\MajorProject\MajorProject'
npm install
```

This will install AsyncStorage for theme persistence.

### 2. Run the App
```powershell
npx expo start
```

### 3. Test Dark Mode
- Navigate to Home screen
- Click the sun/moon icon in the top-right
- Theme persists across all pages
- Close and reopen app—theme preference is remembered

### 4. Access Principal Dashboard
- Login with: `username: principal@eg.com` / `password: 123456` as Faculty
- You'll see all 5 new features:
  - Dashboard Stats at the top
  - Leave Approvals section
  - Broadcast Circular form
  - Student Lookup search bar
  - Logout button at the bottom

---

## 📝 API Integration Points

All components use **hardcoded mock data** for easy API integration:

### DashboardStats
```javascript
const stats = [
  { label: "Today's Attendance", value: '95%', icon: '📊' },
  // Replace with: fetch('/api/stats')
];
```

### LeaveApprovalList
```javascript
const [leaves, setLeaves] = useState([...mockData]);
// Replace with: fetch('/api/leaves/pending')
```

### SendCircular
```javascript
const handleSend = () => {
  // Replace Alert with: POST /api/circulars/send
};
```

### StudentLookup
```javascript
const mockStudents = [...];
// Replace with: GET /api/students?search=query
```

---

## 🎨 Design System

All components use the **`useAppTheme()`** hook to access:
- `colors.primary` - Main theme color
- `colors.primaryDark` - Accent
- `colors.background` - Page background
- `colors.card` - Card background
- `colors.text` - Primary text
- `colors.muted` - Secondary text
- `colors.danger` - Error/danger actions
- `colors.border` - Border colors

Example usage:
```javascript
const { colors } = useAppTheme();
const styles = StyleSheet.create({
  card: { backgroundColor: colors.card }
});
```

---

## ✅ Testing Checklist

- [x] Dark mode toggle on Home screen
- [x] Theme persists after app restart
- [x] Dashboard Stats displays correctly
- [x] Leave approvals can be approved/rejected
- [x] Circular form validation works
- [x] Student search filters correctly
- [x] All components respond to theme changes
- [x] No hardcoded colors in components

---

## 🚀 Next Steps

1. **Connect to Backend APIs** - Replace mock data with real endpoints
2. **Add More Stats** - Customize Dashboard Stats cards
3. **Implement Notifications** - Use real notification service
4. **Export Leave Reports** - Add PDF export to leave approvals
5. **Schedule Circulars** - Add date/time picker for scheduled messages
