import React, { useState } from "react";
import { Link } from "react-router";
import MyContainer from "../components/MyContainer";
import { FaEye, FaRegEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import { signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth } from "../FireBase/Firebase.init";
import { GoogleAuthProvider } from "firebase/auth"


const googleProvider = new GoogleAuthProvider()

const Signin = () => {
  const [show, setShow] = useState(false)
  const [user,setUser] = useState(null)

  const handleShow = () => {
      setShow(!show)
    }
  
  const handleSignin = (e) => {
    e.preventDefault();
      const email = e.target.email.value;
         const password = e.target.password.value;
         // console.log(email, password)
       if (password.length < 6) {
         toast.error("Password should be atleast 6 digits.");
         return 
         }  
       const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]).{8,}$/
      
       if (!passwordPattern.test(password)) {
         toast.error("password is not validated")
         return;
    }
    
    signInWithEmailAndPassword(auth, email, password)
      .then(res => {
        console.log(res)
        setUser(res.user)
        toast.success("Successfully Sign In.")
      }).catch(error => {
       toast.error(error.message)
    })


  };

  const handleGoogleSignin = () => {
    signInWithPopup(auth, googleProvider).then(res => {
      console.log(res.user)
      setUser(res.user)
      toast.success("Google sign In Successfully")
    }).catch(error => {
        toast.error(error.message)
      })
  };

  const handleSignout = () => {
    signOut(auth).then(() => {
      toast.success("Sign Out Successful")
      setUser(null)
    }).catch(error => {
      toast.error(error.message)
    })
  };

 console.log(user)

  return (
    <div className="min-h-[calc(100vh-20px)] flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 relative overflow-hidden">
      {/* Animated glow orbs */}
      <div className="absolute inset-0">
        <div className="absolute w-72 h-72 bg-purple-400/30 rounded-full blur-xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-blue-400/30 rounded-full blur-xl bottom-10 right-10 animate-pulse"></div>
      </div>

      <MyContainer>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-6 lg:p-10 text-white">
          {/* Left section */}
          <div className="max-w-lg text-center lg:text-left">
            <h1 className="text-5xl font-extrabold drop-shadow-lg">
              Welcome Back
            </h1>
            <p className="mt-4 text-lg text-white/80 leading-relaxed">
              Sign in to continue your journey. Manage your account, explore new
              features, and more.
            </p>
          </div>
          {/* copy form and paste here */}
          {/* <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">
            <form onSubmit={handleSignin} className="space-y-5">
                <h2 className="text-2xl font-semibold mb-2 text-center text-white">
                  Sign In
                </h2>

                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type={show?'text':'password'}
                    name="password"
                    placeholder="••••••••"
                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                 <div onClick={handleShow} className="absolute top-9 right-4 ">
                                    {
                                  show ? <FaEye></FaEye> : <FaRegEyeSlash />
                                }
                                </div>
                </div>
                 
                <button type="submit" className="my-btn btn w-full">
                  Login
                </button>

               
                <div className="flex items-center justify-center gap-2 my-2">
                  <div className="h-px w-16 bg-white/30"></div>
                  <span className="text-sm text-white/70">or</span>
                  <div className="h-px w-16 bg-white/30"></div>
                </div>

                
                <button
                  type="button"
                  onClick={handleGoogleSignin}
                  className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="google"
                    className="w-5 h-5"
                  />
                  Continue with Google
                </button>

                <p className="text-center text-sm text-white/80 mt-3">
                  Don’t have an account?{" "}
                  <Link
                    to="/signup"
                    className="text-pink-300 hover:text-white underline"
                  >
                    Sign up
                  </Link>
                </p>
              </form>
          </div> */}


          {/* Login card */}
            <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">
            {user ? (
              <div className="text-center space-y-3">
                <img
                  src={user?.photoURL || "https://via.placeholder.com/88"}
                  className="h-20 w-20 rounded-full mx-auto"
                  alt=""
                />
                <h2 className="text-xl font-semibold">{user?.displayName}</h2>
                <p className="text-white/80">{user?.email}</p>
                <button onClick={handleSignout} className="my-btn btn w-full">
                  Sign Out
                </button>
              </div>
            ) : (
             <form onSubmit={handleSignin} className="space-y-5">
                <h2 className="text-2xl font-semibold mb-2 text-center text-white">
                  Sign In
                </h2>

                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm mb-1">Password</label>
                  <input
                    type={show?'text':'password'}
                    name="password"
                    placeholder="••••••••"
                    className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                 <div onClick={handleShow} className="absolute top-9 right-4 ">
                                    {
                                  show ? <FaEye></FaEye> : <FaRegEyeSlash />
                                }
                                </div>
                </div>
                 
                <button type="submit" className="my-btn btn w-full">
                  Login
                </button>

               
                <div className="flex items-center justify-center gap-2 my-2">
                  <div className="h-px w-16 bg-white/30"></div>
                  <span className="text-sm text-white/70">or</span>
                  <div className="h-px w-16 bg-white/30"></div>
                </div>

                
                <button
                  type="button"
                  onClick={handleGoogleSignin}
                  className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="google"
                    className="w-5 h-5"
                  />
                  Continue with Google
                </button>

                <p className="text-center text-sm text-white/80 mt-3">
                  Don’t have an account?{" "}
                  <Link
                    to="/signup"
                    className="text-pink-300 btn hover:text-white underline"
                  >
                    Sign up
                  </Link>
                </p>
              </form>
            )}
           </div> 

        </div>
      </MyContainer>
    </div>
  );
};

export default Signin;