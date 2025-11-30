import { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import StudentDashboard from "./dashboards/StudentDashboard";
import TeacherDashboard from "./dashboards/TeacherDashboard";

function App() {
  const [userType, setUserType] = useState(null);

  return (
    <div>
      {!userType && (
        <>
          <h1>Welcome</h1>
          <button onClick={() => setUserType("student")}>Student Login</button>
          <button onClick={() => setUserType("teacher")}>Teacher Login</button>
        </>
      )}

      {userType === "student" && <StudentDashboard />}
      {userType === "teacher" && <TeacherDashboard />}
    </div>
  );
}

export default App;


