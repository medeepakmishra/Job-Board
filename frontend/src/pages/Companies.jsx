import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const companies = [
  {
    id: 1,
    name: "TechNova",
    industry: "Software Development",
    location: "Bangalore, India",
    logo: "https://via.placeholder.com/80x80.png?text=T",
  },
  {
    id: 2,
    name: "FinEdge",
    industry: "Finance & Banking",
    location: "Mumbai, India",
    logo: "https://via.placeholder.com/80x80.png?text=F",
  },
  {
    id: 3,
    name: "HealthPlus",
    industry: "Healthcare",
    location: "Delhi, India",
    logo: "https://via.placeholder.com/80x80.png?text=H",
  },
  {
    id: 4,
    name: "EduSpark",
    industry: "EdTech",
    location: "Remote",
    logo: "https://via.placeholder.com/80x80.png?text=E",
  },
];

export default function CompaniesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-blue-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Explore Top Companies</h1>
        <p className="mt-2 text-lg">
          Discover great workplaces and find your next career move
        </p>
      </div>

      {/* Search + Filter */}
      <div className="max-w-4xl mx-auto px-4 mt-8 flex gap-4">
        <Input
          type="text"
          placeholder="Search companies..."
          className="flex-1 border-blue-600"
        />
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          Search
        </Button>
      </div>

      {/* Companies Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {companies.map((company) => (
          <Card
            key={company.id}
            className="shadow-md rounded-2xl hover:shadow-lg transition"
          >
            <CardHeader className="flex items-center gap-4">
              <img
                src={company.logo}
                alt={company.name}
                className="w-16 h-16 rounded-full border border-gray-200"
              />
              <CardTitle>{company.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{company.industry}</p>
              <p className="text-gray-500 text-sm">{company.location}</p>
              <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white">
                View Jobs
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
