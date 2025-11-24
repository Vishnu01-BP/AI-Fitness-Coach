'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  ExternalLink, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Award,
  ArrowLeft,
  Layers
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Button
          variant="ghost"
          onClick={() => router.push('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header Section */}
          <Card className="text-center">
            <CardHeader>
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="text-4xl font-bold mb-4"
              >
                VISHNU B P
              </motion.h1>
              <CardDescription className="text-lg">
                Software Engineer | Data Engineer | Full Stack Developer
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-4 mb-4">
                <a href="tel:+918197697046" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                  <Phone className="w-4 h-4" />
                  +91 8197697046
                </a>
                <a href="mailto:vishnubp71@gmail.com" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                  <Mail className="w-4 h-4" />
                  vishnubp71@gmail.com
                </a>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="outline" asChild>
                  <a href="https://www.linkedin.com/in/vishnu-bp/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://github.com/Vishnu-BP" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="http://vishnubp-6agwswgi7-vishnu-bps-projects-ec279f33.vercel.app" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Portfolio
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Career Objective */}
          <Card>
            <CardHeader>
              <CardTitle>Career Objective</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Final-year Computer Science Engineering student specializing in building scalable{' '}
                <strong>data pipelines</strong>, <strong>automating workflows</strong>, and{' '}
                <strong>Full Stack Development</strong>. Experienced in data ingestion, API integration, 
                and architecting robust systems to support AI/ML analytics. Seeking a role as a{' '}
                <strong>Software Engineer</strong> or <strong>Data Engineer</strong>.
              </p>
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="border-l-4 border-primary pl-4"
                >
                  <h3 className="font-semibold text-lg">B.E in Computer Science Engineering</h3>
                  <p className="text-muted-foreground">Visvesvaraya Technological University</p>
                  <p className="text-sm text-muted-foreground">Hassan, India</p>
                  <p className="text-sm font-medium mt-1">Dec 2022 -- June 2026 (Expected)</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="border-l-4 border-secondary pl-4"
                >
                  <h3 className="font-semibold text-lg">Pre-University Education</h3>
                  <p className="text-muted-foreground">ASC Pre-University College</p>
                  <p className="text-sm text-muted-foreground">Bengaluru, India</p>
                  <p className="text-sm font-medium mt-1">June 2021</p>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-6 h-6" />
                Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Programming</h4>
                  <p className="text-sm text-muted-foreground">
                    Python (Pandas, NumPy, Regex, asyncio), Java, JavaScript
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">AI/ML</h4>
                  <p className="text-sm text-muted-foreground">
                    TensorFlow, Keras, Scikit-learn, XGBoost, NLP, Gemini API, OpenRouter
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Web Development</h4>
                  <p className="text-sm text-muted-foreground">
                    FastAPI, Flask, Streamlit, React.js, Node.js, React Native, Render, CSS, JavaScript
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Databases</h4>
                  <p className="text-sm text-muted-foreground">
                    MySQL, MongoDB, XML, SQLite3, Supabase, PostgreSQL
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Tools & Platforms</h4>
                  <p className="text-sm text-muted-foreground">
                    AWS, Git/GitHub, RabbitMQ, Expo, Langflow, Clerk, Cloudinary, Postman
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Soft Skills</h4>
                  <p className="text-sm text-muted-foreground">
                    Problem Solving, Self-Learning, Team Collaboration, Presentation, Adaptability
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tech Stack - AI Fitness Coach Project */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-6 h-6" />
                Tech Stack - AI Fitness Coach Project
              </CardTitle>
              <CardDescription>
                Technologies and tools used to build this AI-powered fitness application
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-3"
                >
                  <h4 className="font-semibold text-lg border-b pb-2">Frontend</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Next.js 16 (App Router)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">React 19</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">TypeScript</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Tailwind CSS</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Shadcn UI</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Framer Motion</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-3"
                >
                  <h4 className="font-semibold text-lg border-b pb-2">AI & APIs</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Google Gemini API</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">ElevenLabs TTS</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Replicate (Image Generation)</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-3"
                >
                  <h4 className="font-semibold text-lg border-b pb-2">Backend & Database</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Next.js API Routes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Supabase (PostgreSQL)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Row Level Security (RLS)</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="space-y-3"
                >
                  <h4 className="font-semibold text-lg border-b pb-2">Forms & Validation</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">React Hook Form</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Zod (Schema Validation)</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="space-y-3"
                >
                  <h4 className="font-semibold text-lg border-b pb-2">Utilities</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">jsPDF (PDF Export)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">html2canvas</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">next-themes (Dark Mode)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Lucide React (Icons)</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="space-y-3"
                >
                  <h4 className="font-semibold text-lg border-b pb-2">Features</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">AI-Powered Plan Generation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Text-to-Speech (TTS)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Image Generation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">PDF Export</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Dark/Light Mode</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-medium">•</span>
                      <span className="text-sm">Responsive Design</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Internship
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-6 h-6" />
                Internship
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">Software Engineer Intern</h3>
                      <p className="text-muted-foreground">Scaleswift Digital Services LLP</p>
                      <p className="text-sm text-muted-foreground">Bangalore, India</p>
                    </div>
                    <span className="text-sm font-medium">November 2025 – Present</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground mt-3">
                    <li>
                      Engineered a secure authentication bridge merging <strong>Clerk</strong> identity 
                      management with <strong>Supabase</strong> backend services, implementing custom{' '}
                      <strong>JWT injection</strong> to enforce granular <strong>PostgreSQL Row Level 
                      Security (RLS)</strong> policies.
                    </li>
                    <li>
                      Developed a high-performance cross-platform mobile application using{' '}
                      <strong>React Native</strong> and <strong>Expo SDK</strong>, ensuring a seamless 
                      and consistent user experience across both iOS and Android environments.
                    </li>
                    <li>
                      Designed a real-time streak tracking algorithm executing optimized{' '}
                      <strong>SQL queries</strong> on <strong>Supabase</strong>, transforming raw 
                      timestamped logs into actionable user insights displayed via a custom{' '}
                      <strong>React Native</strong> UI.
                    </li>
                    <li>
                      Integrated a scalable AI mediation layer using <strong>OpenRouter</strong>, 
                      orchestrating asynchronous <strong>API calls</strong> to leverage multiple LLMs 
                      for generating dynamic, context-aware recovery insights.
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card> */}

          {/* Projects */}
          <Card>
            <CardHeader>
              <CardTitle>Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="border rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">
                        <a 
                          href="https://movie-recommendation-system-fsug.onrender.com/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="hover:text-primary transition-colors flex items-center gap-2"
                        >
                          Dynamic, Grounded Movie Recommendation Engine
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Tools: Python, FastAPI, Gemini API (RAG), REST API, Uvicorn, Tailwind CSS, Firebase, Open LLM
                      </p>
                    </div>
                    <span className="text-sm font-medium">October 2025</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground mt-3">
                    <li>
                      <strong>Engineered</strong> a robust, full-stack application using Python/FastAPI 
                      to create a secure API proxy, effectively decoupling application logic from the 
                      presentation layer.
                    </li>
                    <li>
                      <strong>Implemented Retrieval-Augmented Generation (RAG)</strong>, utilizing the{' '}
                      <strong>Gemini API</strong> and Google Search Grounding to provide factually 
                      accurate, real-time movie recommendations.
                    </li>
                    <li>
                      <strong>Deployed</strong> the project on <strong>Render</strong>, optimizing 
                      static asset configuration to successfully serve the responsive Tailwind CSS 
                      frontend directly from the Python backend with high availability.
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="border rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">Health GPT: AI-Powered Predictive Healthcare</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Tools: TensorFlow, Keras, Flask, Docker, Logistic Regression, Decision Tree, CNN
                      </p>
                    </div>
                    <span className="text-sm font-medium">March 2025</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground mt-3">
                    <li>
                      <strong>Architected</strong> a multi-modal diagnostic system, training{' '}
                      <strong>CNNs</strong> for medical image analysis and{' '}
                      <strong>Logistic Regression/Decision Trees</strong> for tabular patient data, 
                      achieving high accuracy across diverse datasets.
                    </li>
                    <li>
                      Developed a scalable RESTful API using <strong>Flask</strong> to serve real-time 
                      health predictions and containerized the entire ecosystem with <strong>Docker</strong> 
                      for seamless, environment-agnostic deployment.
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="border rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">Gate Pass Management System (GPMS)</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Tools: Flask, Express.js, MongoDB, XGBoost, EJS, Bcrypt, RBAC, QR Code
                      </p>
                    </div>
                    <span className="text-sm font-medium">April 2025</span>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground mt-3">
                    <li>
                      Implemented <strong>Role-Based Access Control (RBAC)</strong> and secure{' '}
                      <strong>bcrypt</strong> authentication to manage permissions for three distinct 
                      user archetypes: Student, Warden, and Security.
                    </li>
                    <li>
                      Designed a secure verification workflow where Wardens approve requests to generate 
                      tamper-proof <strong>QR Codes</strong>, integrating Flask microservices for logic 
                      processing and Express.js for user management.
                    </li>
                  </ul>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-6 h-6" />
                Certifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-semibold">
                      <a 
                        href="https://www.linkedin.com/learning/certificates/606c46515443ab7ad9a2dea57206d8abd9896d7d61560fbcb4fda63108b8cef6?trk=share_certificate"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors flex items-center gap-2"
                      >
                        TensorFlow: Neural Networks and Working with Tables, Images, NLP
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </h4>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                  </div>
                  <span className="text-sm font-medium">Oct 2025</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-semibold">
                      <a 
                        href="https://www.linkedin.com/learning/certificates/25e32a9d6e3bb47955ff4c975c3e1cb41177200d2a8238dc5fe24028b5095191?trk=share_certificate"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors flex items-center gap-2"
                      >
                        Introduction to Prompt Engineering for Generative AI
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </h4>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                  </div>
                  <span className="text-sm font-medium">Oct 2025</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-semibold">
                      <a 
                        href="https://drive.google.com/file/d/192oSlNhl2Bh32ldZz4UV9IcXZGkpB2yh/view?usp=drive_link"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors flex items-center gap-2"
                      >
                        Technology Innovation and Management
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </h4>
                    <p className="text-sm text-muted-foreground">Open University</p>
                  </div>
                  <span className="text-sm font-medium">Oct 2025</span>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}

