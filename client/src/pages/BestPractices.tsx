import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronDown, ChevronUp, Code2, Lightbulb, Shield } from "lucide-react";

/**
 * Design Philosophy: Best practices reference with category filtering
 * - Organized by practice categories (General, Language-Specific, Project-Specific)
 * - Expandable practice cards with detailed explanations
 * - Quick reference for developers
 * - Clean, scannable layout
 */

interface Practice {
  id: string;
  title: string;
  description: string;
  details: string[];
  example?: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  practices: Practice[];
}

const bestPracticesData: Category[] = [
  {
    id: "general",
    name: "General Coding Principles",
    icon: <Lightbulb className="w-5 h-5" />,
    color: "from-blue-500 to-blue-600",
    practices: [
      {
        id: "p1",
        title: "Be Clear, Not Clever",
        description: "Prioritize readability and maintainability over overly complex code.",
        details: [
          "Code is read more often than it is written",
          "Clarity leads to easier debugging and maintenance",
          "Simplicity benefits the entire team",
          "Avoid technical showmanship in production code",
        ],
        example: "Use descriptive variable names and straightforward logic instead of one-liners",
      },
      {
        id: "p2",
        title: "Keep it Short",
        description: "Methods and classes should be concise and focused.",
        details: [
          "Aim for methods around 10-20 lines of code",
          "Longer methods should be refactored into smaller parts",
          "Single Responsibility Principle (SRP)",
          "Easier to test and understand",
        ],
        example: "Extract complex logic into separate, well-named methods",
      },
      {
        id: "p3",
        title: "Naming Conventions",
        description: "Use clear, descriptive names for variables, methods, and classes.",
        details: [
          "Avoid single-letter variables (except loop counters)",
          "Avoid ambiguous abbreviations",
          "Use domain-specific terminology",
          "Include units in variable names (e.g., timeoutInMilliseconds)",
        ],
        example: "calculateTotalPrice() is clearer than calculate()",
      },
      {
        id: "p4",
        title: "Test, Test, Test",
        description: "Thoroughly test your code to ensure functionality and prevent regressions.",
        details: [
          "Write unit tests for all public methods",
          "Use descriptive test names that explain what is being tested",
          "Aim for high code coverage",
          "Test edge cases and error conditions",
        ],
        example: "Test name: AlertWhenEmailIsMissing() clearly shows what is being tested",
      },
    ],
  },
  {
    id: "language",
    name: "Language-Specific Best Practices",
    icon: <Code2 className="w-5 h-5" />,
    color: "from-cyan-500 to-blue-500",
    practices: [
      {
        id: "p5",
        title: "Use Switch Expressions",
        description: "Prefer switch expressions over excessive if-else statements.",
        details: [
          "More readable and organized structure",
          "Better for comparing a single variable against multiple values",
          "Reduces code complexity",
          "Supported in Java 14+",
        ],
        example: "switch(flavor) { case VANILLA -> ...; case CHOCOLATE -> ...; }",
      },
      {
        id: "p6",
        title: "Avoid Empty Catch Blocks",
        description: "Never leave catch blocks empty - always log or rethrow exceptions.",
        details: [
          "Empty catch blocks hide errors silently",
          "Makes debugging extremely difficult",
          "Log exceptions with full stack traces",
          "Consider rethrowing or returning meaningful values",
        ],
        example: "catch(IOException e) { logger.error('Error reading file', e); }",
      },
      {
        id: "p7",
        title: "Choose Collections Over Arrays",
        description: "Use Java Collections instead of fixed-size arrays for flexibility.",
        details: [
          "Collections offer dynamic resizing",
          "Rich set of utility methods available",
          "Better support for generics",
          "ArrayList, HashSet, HashMap are commonly used",
        ],
        example: "List<String> items = new ArrayList<>(); // Better than String[] array",
      },
      {
        id: "p8",
        title: "Embrace Immutability",
        description: "Design objects to be immutable using the final keyword.",
        details: [
          "Immutable objects are thread-safe",
          "Reduces bugs and side effects",
          "Easier to reason about code behavior",
          "Use final for fields and classes",
        ],
        example: "private final String name; // Cannot be changed after initialization",
      },
      {
        id: "p9",
        title: "Favor Composition Over Inheritance",
        description: "Use composition for building flexible and maintainable systems.",
        details: [
          "Avoids deep inheritance hierarchies",
          "More flexible for code reuse",
          "Reduces coupling between classes",
          "Easier to test and modify",
        ],
        example: "class Car { private Engine engine; } // Composition",
      },
      {
        id: "p10",
        title: "Use Lambdas for Functional Interfaces",
        description: "Streamline code with lambda expressions.",
        details: [
          "Cleaner syntax for functional interfaces",
          "Reduces boilerplate code",
          "Improves readability",
          "Works well with Stream API",
        ],
        example: "list.forEach(item -> System.out.println(item));",
      },
      {
        id: "p11",
        title: "Use Enhanced For Loops or Streams",
        description: "Prefer enhanced for loops or Stream API for iteration.",
        details: [
          "Cleaner and more expressive code",
          "Functional programming approach",
          "Better performance in many cases",
          "Easier to parallelize with streams",
        ],
        example: "for(String item : items) { ... } or items.stream().forEach(...)",
      },
      {
        id: "p12",
        title: "Try-With-Resources",
        description: "Always use try-with-resources for managing resources.",
        details: [
          "Automatically closes resources",
          "Works even if exceptions occur",
          "Cleaner code than manual try-finally",
          "Prevents resource leaks",
        ],
        example: "try(FileReader fr = new FileReader(file)) { ... }",
      },
      {
        id: "p13",
        title: "Untangle Deeply Nested Code",
        description: "Refactor deeply nested structures to improve readability.",
        details: [
          "Extract methods to flatten code",
          "Use early returns to reduce nesting",
          "Apply design patterns when appropriate",
          "Aim for maximum 2-3 levels of nesting",
        ],
        example: "Extract complex conditions into well-named methods",
      },
    ],
  },
  {
    id: "project",
    name: "Project-Specific Best Practices",
    icon: <Shield className="w-5 h-5" />,
    color: "from-teal-500 to-cyan-500",
    practices: [
      {
        id: "p14",
        title: "Keep Dependencies Up to Date",
        description: "Regularly update project dependencies for security and performance.",
        details: [
          "Benefit from bug fixes and improvements",
          "Mitigate security vulnerabilities",
          "Access new features",
          "Use dependency management tools",
        ],
        example: "Use Maven or Gradle to manage and update dependencies",
      },
      {
        id: "p15",
        title: "Check for Vulnerable Dependencies",
        description: "Proactively scan for known vulnerabilities in dependencies.",
        details: [
          "Use security scanning tools",
          "Monitor CVE databases",
          "Update vulnerable packages immediately",
          "Automate vulnerability checks in CI/CD",
        ],
        example: "Use OWASP Dependency-Check or Snyk for scanning",
      },
      {
        id: "p16",
        title: "Avoid Circular Dependencies",
        description: "Design module structure to prevent circular dependencies.",
        details: [
          "Prevents compilation issues",
          "Reduces coupling between modules",
          "Improves modularity",
          "Makes code easier to refactor",
        ],
        example: "Module A depends on B, B depends on C, but C should not depend on A",
      },
    ],
  },
];

export default function BestPractices() {
  const [expandedPractice, setExpandedPractice] = useState<string>("p1");
  const [selectedCategory, setSelectedCategory] = useState<string>("general");

  const currentCategory = bestPracticesData.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">J</span>
              </div>
              <h1 className="text-xl font-bold text-slate-900">Java Learning Hub</h1>
            </Link>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Home
            </Link>
            <Link href="/roadmap" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Roadmap
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12 space-y-4">
          <h1 className="text-5xl font-bold text-slate-900">Best Practices</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Essential guidelines for writing clean, efficient, and maintainable Java code. Master these practices to become a professional developer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Category Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide px-4 mb-4">
                Categories
              </h3>
              {bestPracticesData.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setExpandedPractice(category.practices[0].id);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                    selectedCategory === category.id
                      ? "bg-blue-100 border-2 border-blue-500"
                      : "bg-slate-100 border-2 border-transparent hover:bg-slate-200"
                  }`}
                >
                  <div className={`text-blue-600`}>{category.icon}</div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{category.name}</p>
                    <p className="text-xs text-slate-600">{category.practices.length} practices</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Practices Content */}
          <div className="lg:col-span-3 space-y-6">
            {currentCategory && (
              <>
                <div className={`bg-gradient-to-br ${currentCategory.color} rounded-2xl p-8 text-white`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      {currentCategory.icon}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold">{currentCategory.name}</h2>
                      <p className="text-white/80 mt-1">{currentCategory.practices.length} essential practices</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {currentCategory.practices.map((practice) => (
                    <div
                      key={practice.id}
                      className="bg-white border-2 border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all duration-200"
                    >
                      <button
                        onClick={() =>
                          setExpandedPractice(
                            expandedPractice === practice.id ? "" : practice.id
                          )
                        }
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                      >
                        <div className="text-left">
                          <h3 className="text-lg font-bold text-slate-900">
                            {practice.title}
                          </h3>
                          <p className="text-slate-600 text-sm mt-1">
                            {practice.description}
                          </p>
                        </div>
                        <div className="flex-shrink-0 ml-4">
                          {expandedPractice === practice.id ? (
                            <ChevronUp className="w-5 h-5 text-blue-600" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-slate-400" />
                          )}
                        </div>
                      </button>

                      {expandedPractice === practice.id && (
                        <div className="border-t border-slate-200 px-6 py-4 bg-slate-50">
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-semibold text-slate-900 mb-3">
                                Key Points
                              </h4>
                              <ul className="space-y-2">
                                {practice.details.map((detail, idx) => (
                                  <li key={idx} className="flex gap-3 text-slate-700">
                                    <span className="text-blue-600 font-bold flex-shrink-0">
                                      •
                                    </span>
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {practice.example && (
                              <div>
                                <h4 className="font-semibold text-slate-900 mb-2">
                                  Example
                                </h4>
                                <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                                  {practice.example}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600 mt-20">
        <div className="container max-w-4xl mx-auto px-4 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-white">Ready to Apply These Practices?</h2>
            <p className="text-lg text-blue-100">
              Start with the learning roadmap and apply these best practices as you progress through each phase
            </p>
          </div>
          <Link href="/roadmap">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              View Learning Roadmap
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Java Learning Hub. Master Java best practices.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
