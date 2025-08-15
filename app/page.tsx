"use client";

import { useState, useEffect } from "react";
import { AssessmentForm } from "@/components/assessment-form";
import { AssessmentResults } from "@/components/assessment-results";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, ArrowRight, Users, Shield, Target, Workflow, CheckCircle2, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [assessmentState, setAssessmentState] = useState<"intro" | "assessment" | "results">("intro");
  const [responses, setResponses] = useState<Record<number, number>>({});

  // Scroll to top when state changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [assessmentState]);

  const handleStart = () => {
    setAssessmentState("assessment");
  };

  const handleComplete = (assessmentResponses: Record<number, number>) => {
    setResponses(assessmentResponses);
    setAssessmentState("results");
  };

  const handleRetake = () => {
    setResponses({});
    setAssessmentState("assessment");
  };

  if (assessmentState === "results") {
    return <AssessmentResults responses={responses} onRetake={handleRetake} />;
  }

  if (assessmentState === "assessment") {
    return <AssessmentForm onComplete={handleComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.8 }}
              className="inline-block mb-6"
            >
              <Brain className="w-20 h-20 text-blue-600 mx-auto" />
            </motion.div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Execution & Readiness Assessment
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Evaluate your organization's readiness to adopt and scale AI effectively across seven key competency domains
            </p>
          </div>

          <Card className="mb-8 border-2 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">About This Assessment</CardTitle>
              <CardDescription className="text-base">
                Based on research-backed competency clusters proven to predict AI impact
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">What You'll Evaluate:</h3>
                  <div className="space-y-2">
                    {[
                      { icon: Brain, label: "Mindset & Ethics" },
                      { icon: Shield, label: "Governance & Risk" },
                      { icon: Target, label: "Opportunity Discovery" },
                      { icon: Workflow, label: "Workflow Integration" }
                    ].map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <item.icon className="w-5 h-5 text-blue-600" />
                        <span>{item.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">Assessment Details:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span>28 research-based questions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-green-600" />
                      <span>Role-specific versions available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span>Instant scoring & insights</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Badge variant="outline">10-15 minutes</Badge>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">How It Works:</h3>
                <ol className="space-y-2 text-sm">
                  <li>1. Rate each statement on a 5-point scale based on your current practices</li>
                  <li>2. Complete all seven domain sections</li>
                  <li>3. Receive instant scores with personalized recommendations</li>
                  <li>4. Export results and track progress over time</li>
                </ol>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="pt-4"
              >
                <Button
                  size="lg"
                  onClick={handleStart}
                  className="w-full text-lg py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  Start Assessment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground">
            <p>This assessment is designed to establish a baseline for your AI journey.</p>
            <p>Retake every 3-6 months to track progress and refine your strategy.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
