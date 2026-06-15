import "./App.css";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";

function App() {
 

  return (
    <>
      <h1>Whisper</h1>
       <header>
        
          <SignedOut>
            <SignInButton mode="modal" />
          </SignedOut>

          <SignedIn>
            <UserButton/>
          </SignedIn>
        
      </header>
      
    </>
  );
}

export default App;
