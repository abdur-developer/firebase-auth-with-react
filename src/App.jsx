import { createUserWithEmailAndPassword, getAuth, GithubAuthProvider, GoogleAuthProvider, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, updateProfile } from "firebase/auth";
import './App.css'
import { useRef, useState } from "react";
import { app } from "./firebase.init";

function App() {
  const [googleUser, setGoogleUser] = useState(null);
  const [githubUser, setGithubUser] = useState(null);
  const [emailUser, setEmailUser] = useState(null);
  const [hideSignup, setHideSignup] = useState(true);
  const [hideSignin, setHideSignin] = useState(true);
  const [hideForget, setHideForget] = useState(true);
  const [hideInPass, setHideInPass] = useState(true);

  const forgotEmailRef = useRef();

  const auth = getAuth(app);

  console.log("Google", googleUser);
  console.log("Github", githubUser);
  console.log("Email", emailUser);

  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();


  const byGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then(res => setGoogleUser(res.user))
      .catch(err => console.log(err));
  }
  const byGithub = () => {
    signInWithPopup(auth, githubProvider)
      .then(res => setGithubUser(res.user))
      .catch(err => console.log(err));
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const pass = e.target.password.value.trim();
    createUserWithEmailAndPassword(auth, email, pass)
      .then(res => {

        setEmailUser(res.user);

        updateProfile(auth.currentUser, {
          displayName: name, photoURL: "https://randomuser.me/api/portraits/men/47.jpg"
        }).then(() => {
          console.log("Updated Profile");
        }).catch((error) => {
          console.log(error.message);
        });


        sendEmailVerification(auth.currentUser)
          .then(() => {
            console.log("sent email to verify");
          });

        setHideSignup(!hideSignup);
      })
      .catch(err => console.log(err));
  }
  const forgotPass = () => {
    const email = forgotEmailRef.current.value.trim();
    sendPasswordResetEmail(auth, email)
      .then(() => {
        console.log("Password reset email sent!");
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const pass = e.target.password.value.trim();
    signInWithEmailAndPassword(auth, email, pass)
      .then(res => {

        setEmailUser(res.user);
        setHideSignin(!hideSignin);
      })
      .catch(err => console.log(err));
  }
  return (
    <>

      {/* Sign in Form */}
      <form className={`flex flex-col items-center gap-2 mt-10 ${hideSignin && "hidden"}`} onSubmit={handleLoginSubmit}>

        <label className="input validator">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          <input type="email" name="email" placeholder="mail@site.com" required />
        </label>
        <div className="validator-hint hidden">Enter valid email address</div>

        <label className="input validator">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
              ></path>
              <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
            </g>
          </svg>
          <input
            type={hideInPass ? "password" : "text"}
            required
            name="password"
            placeholder="Password"
            minLength="8"
            pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
            title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
          />
          <span className="cursor-pointer" onClick={() => setHideInPass(!hideInPass)}>
            {
              hideInPass ?
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-[1em] opacity-50">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg> :
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-[1em] opacity-50">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>

            }

          </span>
        </label>

        <p onClick={() => setHideForget(!hideForget)}>Forgot password ?</p>

        <input type="submit" value="Submit" className="btn" />
        <p className="validator-hint hidden">
          Must be more than 8 characters, including <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
        </p>
      </form>

      <form className={`flex flex-col items-center gap-2 mt-10 ${hideSignup && "hidden"}`} onSubmit={handleSubmit}>

        <label className="input">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-[1em] opacity-50">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>

          <input type="text" name="name" placeholder="Abdur Rahman" required />
        </label>

        <label className="input validator">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          <input type="email" name="email" placeholder="mail@site.com" required />
        </label>
        <div className="validator-hint hidden">Enter valid email address</div>

        <label className="input validator">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
              ></path>
              <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
            </g>
          </svg>
          <input
            type={hideInPass ? "password" : "text"}
            required
            name="password"
            placeholder="Password"
            minLength="8"
            pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
            title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
          />
          <span className="cursor-pointer" onClick={() => setHideInPass(!hideInPass)}>
            {
              hideInPass ?
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-[1em] opacity-50">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg> :
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-[1em] opacity-50">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>

            }

          </span>
        </label>

        <input type="submit" value="Submit" className="btn" />
        <p className="validator-hint hidden">
          Must be more than 8 characters, including <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
        </p>
      </form>

      <div className={`flex justify-center items-center my-10  ${hideForget && "hidden"}`}>
        <div className="join">
          <div>
            <label className="input validator join-item">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" name="email" ref={forgotEmailRef} placeholder="mail@site.com" required />
            </label>
            <div className="validator-hint hidden">Enter valid email address</div>
          </div>
          <button className="btn btn-neutral join-item" onClick={forgotPass}>Reset Password</button>
        </div>
      </div>

      <div className={`flex flex-col items-center mb-10 ${emailUser || "hidden"}`}>
        <h1>Email User</h1>
        <img src={emailUser?.photoURL} className="w-28" />
        <p>Name: {emailUser?.displayName}</p>
        <p>Email: {emailUser?.email}</p>
      </div>
      <div className={`flex flex-col items-center mb-10 ${googleUser || "hidden"}`}>
        <h1>Google User</h1>
        <img src={googleUser?.photoURL} className="w-28" />
        <p>Name: {googleUser?.displayName}</p>
        <p>Email: {googleUser?.email}</p>
      </div>
      <div className={`flex flex-col items-center ${githubUser || "hidden"}`}>
        <h1>Github User</h1>
        <img src={githubUser?.photoURL} className="w-28" />
        <p>Name: {githubUser?.displayName}</p>
        <p>Email: {githubUser?.email}</p>
      </div>
      <div className="flex flex-col items-center gap-2 mt-16">


        <button className="btn bg-white text-black border-[#e5e5e5]" onClick={() => setHideSignin(!hideSignin)}>
          <svg aria-label="Email icon" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="black"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></g></svg>
          Login with Email
        </button>
        <button className="btn bg-white text-black border-[#e5e5e5]" onClick={() => setHideSignup(!hideSignup)}>
          <svg aria-label="Email icon" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="black"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></g></svg>
          Register with Email
        </button>

        <button className="btn bg-black text-white border-black" onClick={byGithub}>
          <svg aria-label="GitHub logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="white" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"></path></svg>
          Login with GitHub
        </button>

        <button className="btn bg-white text-black border-[#e5e5e5]" onClick={byGoogle}>
          <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
          Login with Google
        </button>
      </div>
    </>
  )
}

export default App
