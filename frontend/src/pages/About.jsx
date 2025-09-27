// export default function About() {
//   return (
//     <div className="p-8 max-w-2xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4">About JobBoard</h2>
//       <p>
//         JobBoard ek modern job portal hai jahan pe job seekers aur recruiters easily connect ho sakte hain. 
//         Yahan pe aap apna dream job dhundh sakte ho, companies ki job openings dekh sakte ho, aur recruiters directly post kar sakte hain.
//       </p>
//       <p className="mt-2">
//         Yeh project React, Tailwind CSS, aur shadcn/ui par bana hai. 
//         Aapko modern UI aur smooth experience milega!
//       </p>
//     </div>
//   );
// }



// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// export default function AboutPage() {
//   return (
//     <div className="min-h-screen bg-white text-gray-800">
//       {/* Hero */}
//       <section className="max-w-4xl mx-auto px-6 py-20 text-center">
//         <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
//           About Our Job Board
//         </h1>
//         <p className="mt-6 text-lg text-gray-600 leading-relaxed">
//           We connect talented job seekers with top companies. Our mission is to
//           simplify the hiring process and empower people to build amazing careers.
//         </p>
//       </section>

//       {/* Values with Cards */}
//       <section className="bg-gray-50 py-16">
//         <div className="max-w-5xl mx-auto px-6 grid gap-8 md:grid-cols-3">
//           <Card className="rounded-2xl shadow">
//             <CardHeader>
//               <CardTitle>Transparency</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-gray-600">
//                 We believe in clear communication and honest opportunities.
//               </p>
//             </CardContent>
//           </Card>

//           <Card className="rounded-2xl shadow">
//             <CardHeader>
//               <CardTitle>Innovation</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-gray-600">
//                 Constantly improving to provide the best hiring experience.
//               </p>
//             </CardContent>
//           </Card>

//           <Card className="rounded-2xl shadow">
//             <CardHeader>
//               <CardTitle>Support</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-gray-600">
//                 Helping both employers and job seekers every step of the way.
//               </p>
//             </CardContent>
//           </Card>
//         </div>
//       </section>
//     </div>
//   );
// }










export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 mb-18">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
          About Our Job Board
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
          We are a next-generation job platform helping thousands of job seekers
          connect with top employers. Our goal is to simplify the hiring journey
          and empower people to build successful careers.
        </p>
      </section>

      {/* Company Info */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-2 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed">
            Founded in 2005, our platform has quickly grown into a trusted space
            for companies and professionals. We focus on innovation, transparency,
            and creating value for everyone involved in the hiring process.
          </p>
          <ul className="space-y-3 text-gray-700 list-disc list-inside">
            <li>10,000+ active job listings</li>
            <li>5,000+ companies registered</li>
            <li>1,00,000+ job seekers engaged</li>
          </ul>
        </div>
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Company workspace"
          className="rounded-2xl shadow-lg"
        />
      </section>

      {/* Achievements */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-12">
          <h2 className="text-3xl font-bold">Our Achievements</h2>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-5xl font-extrabold text-indigo-600">5k+</p>
              <p className="text-gray-600">Companies Onboarded</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-extrabold text-indigo-600">100k+</p>
              <p className="text-gray-600">Active Job Seekers</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-extrabold text-indigo-600">95%</p>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-6xl mx-auto px-6 py-16 space-y-12">
        <h2 className="text-3xl font-bold text-center">Our Values</h2>
        <div className="grid gap-10 md:grid-cols-3">
          <div className="p-6 bg-gray-300 rounded-2xl shadow space-y-3 text-center">
            <h3 className="text-xl font-semibold">Transparency</h3>
            <p className="text-gray-600">
              Open communication and honest opportunities.
            </p>
          </div>
          <div className="p-6 bg-gray-300 rounded-2xl shadow space-y-3 text-center">
            <h3 className="text-xl font-semibold">Innovation</h3>
            <p className="text-gray-600">
              Continuously improving to provide the best hiring experience.
            </p>
          </div>
          <div className="p-6 bg-gray-300 rounded-2xl shadow space-y-3 text-center">
            <h3 className="text-xl font-semibold">Support</h3>
            <p className="text-gray-600">
              Helping both employers and job seekers succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-100 rounded-md py-16">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <h2 className="text-3xl font-bold text-center">Meet Our Team</h2>
          <div className="grid gap-8 md:grid-cols-3 text-center">
            <div className="p-6 rounded-2xl shadow bg-gradient-to-br from-gray-200 to-white">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Team member"
                className="w-32 h-32 mx-auto rounded-full shadow"
              />
              <h3 className="font-semibold">Alex Johnson</h3>
              <p className="text-gray-500">Founder & CEO</p>
            </div>
            <div className="p-6 rounded-2xl shadow bg-gradient-to-br from-gray-200 to-white">
              <img
                src="https://images.unsplash.com/photo-1672249720268-095a577bab89?q=80&w=1072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Team member"
                className="w-32 h-32 mx-auto rounded-full shadow"
              />
              <h3 className="font-semibold">Priya Sharma</h3>
              <p className="text-gray-500">Head of Operations</p>
            </div>
            <div className="p-6 rounded-2xl shadow bg-gradient-to-br from-gray-200 to-white h-80">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Team member"
                className="w-32 h-32 mx-auto rounded-full shadow"
              />
              <h3 className="font-semibold">David Kim</h3>
              <p className="text-gray-500">Product Manager</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center space-y-6">
        <h2 className="text-3xl font-bold">Get In Touch</h2>
        <p className="text-gray-600">
          Have questions or want to partner with us? We’d love to hear from you.
        </p>
        <a
          href="mailto:contact@jobboard.com"
          className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
}
