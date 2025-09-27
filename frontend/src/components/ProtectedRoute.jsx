// // src/components/ProtectedRoute.jsx
// import React from "react";
// import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";
// import { UserButton } from "@clerk/clerk-react";
// import { SignInButton } from "@clerk/clerk-react";
// import { Button } from "@/components/ui/button";

// const ProtectedRoute = ({ children }) => {
//   return (
//     <>
//       <SignedIn><UserButton /></SignedIn>
      
//       <SignedOut>
//           <SignInButton mode="modal">
//     <Button variant="outline">Login</Button>
//   </SignInButton>
//       </SignedOut>
//     </>
//   );
// };

// export default ProtectedRoute;


import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

export default function ProtectedRoute({ children }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
