import { useState } from "react";

function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    
    <div className=" shadow-2xl flex  flex-wrap  border border-gray-400 rounded px-2 mt-20 py-1 w-64 m-auto gap-3 text-center">
        <div >

        <div className="input">
            <h1>Enter your Password</h1>
            </div>
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
        className="flex-1 outline-none "/>
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="ml-2 text-gray-600"
        >
        {showPassword ? "👁" : "👁"}
      </button> 
            </div>
    </div>
  );
}

export default PasswordInput;
