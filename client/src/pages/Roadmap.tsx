import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronDown, ChevronUp, CheckCircle2, Circle } from "lucide-react";

/**
 * Design Philosophy: Interactive learning roadmap with progress tracking
 * - Expandable phase cards with detailed topics
 * - Visual progress indicators
 * - Interactive checkboxes for tracking completion
 * - Sidebar navigation for quick phase access
 */

interface Topic {
  id: string;
  name: string;
  completed: boolean;
}

interface Phase {
  id: string;
  number: number;
  title: string;
  description: string;
  topics: Topic[];
  color: string;
}

const initialPhases: Phase[] = [
  {
    id: "phase1",
    number: 1,
    title: "Core Java Fundamentals",
    description: "Establish a strong understanding of Java's syntax, OOP principles, and fundamental constructs.",
    color: "from-blue-500 to-blue-600",
    topics: [
      { id: "t1", name: "Basic Syntax", completed: false },
      { id: "t2", name: "Data Types & Variables", completed: false },
      { id: "t3", name: "Control Flow (if/else, switch, loops)", completed: false },
      { id: "t4", name: "Type Casting & Strings", completed: false },
      { id: "t5", name: "Object-Oriented Programming (OOP)", completed: false },
      { id: "t6", name: "Classes, Objects & Methods", completed: false },
      { id: "t7", name: "Inheritance & Polymorphism", completed: false },
      { id: "t8", name: "Encapsulation & Interfaces", completed: false },
      { id: "t9", name: "Exception Handling", completed: false },
      { id: "t10", name: "Collections & Generics", completed: false },
    ],
  },
  {
    id: "phase2",
    number: 2,
    title: "Intermediate Java & Advanced Concepts",
    description: "Explore advanced features and concepts critical for developing robust applications.",
    color: "from-cyan-500 to-blue-500",
    topics: [
      { id: "t11", name: "Concurrency & Threads", completed: false },
      { id: "t12", name: "Virtual Threads (Project Loom)", completed: false },
      { id: "t13", name: "Java Memory Model", completed: false },
      { id: "t14", name: "Lambda Expressions", completed: false },
      { id: "t15", name: "Functional Interfaces", completed: false },
      { id: "t16", name: "Stream API", completed: false },
      { id: "t17", name: "JDBC & Database Access", completed: false },
      { id: "t18", name: "Spring Data JPA", completed: false },
      { id: "t19", name: "Hibernate ORM", completed: false },
      { id: "t20", name: "Maven & Gradle", completed: false },
      { id: "t21", name: "Unit Testing (JUnit, TestNG)", completed: false },
      { id: "t22", name: "Integration Testing & Mocking", completed: false },
    ],
  },
  {
    id: "phase3",
    number: 3,
    title: "Web Development with Java (Backend)",
    description: "Build modern web applications using popular frameworks and technologies.",
    color: "from-teal-500 to-cyan-500",
    topics: [
      { id: "t23", name: "Spring Framework Basics", completed: false },
      { id: "t24", name: "Spring Boot Essentials", completed: false },
      { id: "t25", name: "Dependency Injection", completed: false },
      { id: "t26", name: "RESTful API Design", completed: false },
      { id: "t27", name: "Web Security Fundamentals", completed: false },
      { id: "t28", name: "Spring Data & Persistence", completed: false },
      { id: "t29", name: "Error Handling & Validation", completed: false },
      { id: "t30", name: "Play Framework (Alternative)", completed: false },
      { id: "t31", name: "Quarkus Framework", completed: false },
    ],
  },
  {
    id: "phase4",
    number: 4,
    title: "Modern Java Ecosystem & Trends",
    description: "Stay current with emerging technologies and contemporary development practices.",
    color: "from-emerald-500 to-teal-500",
    topics: [
      { id: "t32", name: "Cloud-Native Architectures", completed: false },
      { id: "t33", name: "Microservices Design", completed: false },
      { id: "t34", name: "Docker & Containerization", completed: false },
      { id: "t35", name: "Kubernetes Orchestration", completed: false },
      { id: "t36", name: "AI Integration with Java", completed: false },
      { id: "t37", name: "Spring AI Framework", completed: false },
      { id: "t38", name: "Project Valhalla (Value Objects)", completed: false },
      { id: "t39", name: "Observability & Monitoring", completed: false },
      { id: "t40", name: "Performance Optimization", completed: false },
    ],
  },
];

export default function Roadmap() {
  const [phases, setPhases] = useState<Phase[]>(initialPhases);
  const [expandedPhase, setExpandedPhase] = useState<string>("phase1");

  const toggleTopic = (phaseId: string, topicId: string) => {
    setPhases(
      phases.map((phase) =>
        phase.id === phaseId
          ? {
              ...phase,
              topics: phase.topics.map((topic) =>
                topic.id === topicId ? { ...topic, completed: !topic.completed } : topic
              ),
            }
          : phase
      )
    );
  };

  const getPhaseProgress = (phase: Phase) => {
    const completed = phase.topics.filter((t) => t.completed).length;
    return Math.round((completed / phase.topics.length) * 100);
  };

  const getTotalProgress = () => {
    const allTopics = phases.flatMap((p) => p.topics);
    const completed = allTopics.filter((t) => t.completed).length;
    return Math.round((completed / allTopics.length) * 100);
  };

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
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-slate-600">Overall Progress</p>
              <p className="text-2xl font-bold text-blue-600">{getTotalProgress()}%</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide px-4 mb-4">
                Learning Phases
              </h3>
              {phases.map((phase) => {
                const progress = getPhaseProgress(phase);
                return (
                  <button
                    key={phase.id}
                    onClick={() => setExpandedPhase(phase.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                      expandedPhase === phase.id
                        ? "bg-blue-100 border-2 border-blue-500"
                        : "bg-slate-100 border-2 border-transparent hover:bg-slate-200"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-slate-900">Phase {phase.number}</p>
                        <span className="text-xs font-bold text-blue-600">{progress}%</span>
                      </div>
                      <div className="w-full bg-slate-300 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Phase Details */}
          <div className="lg:col-span-3 space-y-6">
            {phases.map((phase) => (
              <div
                key={phase.id}
                className={`transition-all duration-300 ${
                  expandedPhase === phase.id ? "block" : "hidden"
                }`}
              >
                <div className={`bg-gradient-to-br ${phase.color} rounded-2xl p-8 text-white mb-6`}>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold opacity-90 uppercase tracking-wide">
                        Phase {phase.number}
                      </p>
                      <h2 className="text-4xl font-bold mt-2">{phase.title}</h2>
                    </div>
                    <p className="text-lg opacity-95">{phase.description}</p>
                    <div className="pt-4 border-t border-white/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm opacity-90">Progress</p>
                          <p className="text-3xl font-bold">{getPhaseProgress(phase)}%</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm opacity-90">Topics Completed</p>
                          <p className="text-3xl font-bold">
                            {phase.topics.filter((t) => t.completed).length}/{phase.topics.length}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Topics List */}
                <div className="space-y-3">
                  {phase.topics.map((topic) => (
                    <div
                      key={topic.id}
                      className="bg-white border-2 border-slate-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                      onClick={() => toggleTopic(phase.id, topic.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          {topic.completed ? (
                            <CheckCircle2 className="w-6 h-6 text-green-500" />
                          ) : (
                            <Circle className="w-6 h-6 text-slate-400" />
                          )}
                        </div>
                        <div className="flex-grow">
                          <p
                            className={`font-medium transition-all ${
                              topic.completed
                                ? "text-slate-500 line-through"
                                : "text-slate-900"
                            }`}
                          >
                            {topic.name}
                          </p>
                        </div>
                        <div className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                          {topic.completed ? "Completed" : "In Progress"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Phase Navigation */}
                <div className="flex gap-4 mt-8">
                  {phase.number > 1 && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        const prevPhase = phases.find((p) => p.number === phase.number - 1);
                        if (prevPhase) setExpandedPhase(prevPhase.id);
                      }}
                    >
                      ← Previous Phase
                    </Button>
                  )}
                  {phase.number < 4 && (
                    <Button
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        const nextPhase = phases.find((p) => p.number === phase.number + 1);
                        if (nextPhase) setExpandedPhase(nextPhase.id);
                      }}
                    >
                      Next Phase →
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Java Learning Hub. Track your progress and master Java.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
