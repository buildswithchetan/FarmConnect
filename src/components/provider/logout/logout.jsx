function Logout(){


    return(
        <div className="logout">
           


        </div>
    )
}

export default Logout
/*
if (user) {
  localStorage.setItem(
    "loggedinuser",
    JSON.stringify({ ...user, role })
  );

  setfarmer(user);
  setuser(user);
  setRole(role);

  alert("Login Successful");
} else {
  alert("Invalid mobile or password");

















  import { useState } from "react";
import "./rightside.css";
import FarmerDashbord from "../FARMERDASHBORD/fdashbord";
import ProviderDashbord from "../provider/providerDashbord/providerDashbord";

function Rightside({ setuser, setRole }) {
  const [farmer, setfarmer] = useState({});
  const [role, setrole] = useState("farmer");

  const [logindata, setlogin] = useState({
    mobile: "",
    password: "",
  });

  function loginprocess(e) {
    setlogin({
      ...logindata,
      [e.target.name]: e.target.value,
    });
  }

  function lg(e) {
    e.preventDefault();

    if (!logindata.mobile.trim() || !logindata.password.trim()) {
      alert("Please enter mobile number and password");
      return;
    }

    let storagekey = "";

    if (role === "farmer") {
      storagekey = "farmer";
    } else if (role === "provider") {
      storagekey = "providers";
    } else if (role === "admin") {
      storagekey = "admin";
    }

    let saveduser;

    try {
      saveduser = JSON.parse(localStorage.getItem(storagekey)) || [];
    } catch {
      alert("Registration data format is incorrect");
      return;
    }

    const users = Array.isArray(saveduser)
      ? saveduser
      : saveduser
      ? [saveduser]
      : [];

    const user = users.find(
      (data) =>
        String(data.mobile) === logindata.mobile &&
        data.password === logindata.password
    );

    if (user) {
      localStorage.setItem(
        "loggedinuser",
        JSON.stringify({
          ...user,
          role,
        })
      );

      setfarmer(user);

      if (setuser) {
        setuser(user);
      }

      if (setRole) {
        setRole(role);
      }

      alert("Login Successful");
    } else {
      alert("Invalid mobile number or password");
    }
  }

  // Dashboard Redirection
  if (Object.keys(farmer).length > 0) {
    if (role === "farmer") {
      return <FarmerDashbord user={farmer} />;
    }

    if (role === "provider") {
      return <ProviderDashbord user={farmer} />;
    }

    return <h2>Admin Login Successful</h2>;
  }

  return (
    <div className="rightside">
      <div className="r1">
        <h3>Login</h3>
        <p>Welcome back! Please login to your account</p>
      </div>

      <form onSubmit={lg}>
        <div className="r2">
          <h3>Email / Mobile Number</h3>
          <input
            type="tel"
            placeholder="Enter your email or mobile number"
            name="mobile"
            value={logindata.mobile}
            onChange={loginprocess}
          />
        </div>

        <div className="r3">
          <h3>Password</h3>
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={logindata.password}
            onChange={loginprocess}
          />
        </div>

        <div className="r4">
          <h6>Remember me</h6>
          <h5>Forgot password?</h5>
        </div>

        <div className="lg1">
          <button
            type="button"
            className={role === "farmer" ? "active" : ""}
            onClick={() => setrole("farmer")}
          >
            Farmer
          </button>

          <button
            type="button"
            className={role === "provider" ? "active" : ""}
            onClick={() => setrole("provider")}
          >
            Provider
          </button>

          <button
            type="button"
            className={role === "admin" ? "active" : ""}
            onClick={() => setrole("admin")}
          >
            Admin
          </button>
        </div>

        <div className="r5">
          <button type="submit">Login</button>
        </div>
      </form>

      <div className="r6">
        <h6>
          Don't have an account? <span>Register</span>
        </h6>
      </div>
    </div>
  );
}

export default Rightside;
}
  */