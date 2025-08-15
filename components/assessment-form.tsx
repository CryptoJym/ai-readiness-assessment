"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Check, Brain, Shield, Target, Workflow, CheckCircle2, Zap, Users } from "lucide-react";
import { assessmentItems, assessmentDomains, ratingScale, domainColors, type Domain } from "@/lib/assessment-data";

interface AssessmentFormProps {
  onComplete: (responses: Record<number, number>) => void;
  userRole?: string;
}

export function AssessmentForm({ onComplete, userRole = "All" }: AssessmentFormProps) {
  const [currentDomainIndex, setCurrentDomainIndex] = useState(0);
  const [responses, setResponses] = useState<Record<number, number>>({});

  // Scroll to top when domain changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentDomainIndex]);

  const getDomainIcon = (domain: string) => {
    const icons: Record<string, any> = {
      "Mindset & Ethics": Brain,
      "Governance & Risk": Shield,
      "Opportunity Discovery & Portfolio": Target,
      "Workflow Integration & Prompting": Workflow,
      "Verification & Quality": CheckCircle2,
      "Execution Discipline (4DX)": Zap,
      "Culture & Change (Trust & Inclusion)": Users
    };
    return icons[domain] || Brain;
  };

  const currentDomain = assessmentDomains[currentDomainIndex];
  const DomainIcon = getDomainIcon(currentDomain);
  const domainItems = assessmentItems.filter(item => item.domain === currentDomain);
  
  // Filter items based on user role if specified
  const relevantItems = userRole === "All" 
    ? domainItems 
    : domainItems.filter(item => 
        item.audience.some(aud => aud.toLowerCase().includes(userRole.toLowerCase()))
      );

  const totalDomains = assessmentDomains.length;
  const progress = ((currentDomainIndex + 1) / totalDomains) * 100;

  const allDomainQuestionsAnswered = relevantItems.every(item => responses[item.id] !== undefined);
  const totalAnswered = Object.keys(responses).length;
  const totalQuestions = userRole === "All" 
    ? assessmentItems.length 
    : assessmentItems.filter(item => 
        item.audience.some(aud => aud.toLowerCase().includes(userRole.toLowerCase()))
      ).length;

  const handleNext = () => {
    if (currentDomainIndex < totalDomains - 1) {
      setCurrentDomainIndex(prev => prev + 1);
    } else {
      onComplete(responses);
    }
  };

  const handlePrevious = () => {
    if (currentDomainIndex > 0) {
      setCurrentDomainIndex(prev => prev - 1);
    }
  };

  const handleRatingChange = (itemId: number, value: string) => {
    setResponses(prev => ({ ...prev, [itemId]: parseInt(value) }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">AI Readiness Assessment</h2>
          <Badge variant="outline" className="text-sm">
            {totalAnswered} / {totalQuestions} answered
          </Badge>
        </div>
        <div className="space-y-3">
          <div className="relative">
            <Progress value={progress} className="h-3" />
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full opacity-20"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <p className="text-muted-foreground">
              Domain {currentDomainIndex + 1} of {totalDomains}: <span className="font-semibold text-foreground">{currentDomain}</span>
            </p>
            <p className="text-muted-foreground">
              {Math.round(progress)}% complete
            </p>
          </div>
        </div>
      </div>

      {/* Domain Progress Indicators */}
      <div className="mb-6">
        <div className="flex items-center justify-center space-x-2">
          {assessmentDomains.map((domain, index) => (
            <motion.div
              key={domain}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="relative group"
            >
              <div
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index < currentDomainIndex
                    ? "bg-green-500 w-8"
                    : index === currentDomainIndex
                    ? "bg-blue-500 w-12"
                    : "bg-gray-300"
                }`}
              />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {domain}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentDomain}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-2 shadow-lg">
            <CardHeader 
              className="relative overflow-hidden py-6"
              style={{
                background: `linear-gradient(135deg, ${domainColors[currentDomain as keyof typeof domainColors]?.primary || '#3B82F6'}dd 0%, ${domainColors[currentDomain as keyof typeof domainColors]?.dark || '#2563EB'}ee 100%)`
              }}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="p-3 rounded-lg bg-white/20 backdrop-blur-sm"
                  >
                    <DomainIcon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-white">{currentDomain}</CardTitle>
                </div>
                <CardDescription className="text-base text-white/90">
                  Please rate each statement based on your organization's current practices
                </CardDescription>
              </div>
              <div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                style={{ 
                  backgroundColor: 'white'
                }}
              />
            </CardHeader>
            <CardContent className="pt-6 space-y-8">
              {relevantItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-relaxed">
                        {item.question}
                      </p>
                      <div className="flex gap-2 mt-2">
                        {item.audience.map(aud => (
                          <Badge key={aud} variant="secondary" className="text-xs">
                            {aud}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {responses[item.id] && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex-shrink-0"
                      >
                        <Check className="w-5 h-5 text-green-600" />
                      </motion.div>
                    )}
                  </div>

                  <RadioGroup
                    value={responses[item.id]?.toString()}
                    onValueChange={(value) => handleRatingChange(item.id, value)}
                    className="space-y-2"
                  >
                    {ratingScale.map((rating) => (
                      <motion.label
                        key={`${item.id}-${rating.value}`}
                        htmlFor={`question-${item.id}-rating-${rating.value}`}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all relative ${
                          responses[item.id] === rating.value
                            ? "shadow-md"
                            : "border-gray-200 hover:border-gray-300 hover:bg-gray-50/50 dark:hover:bg-gray-800/50"
                        }`}
                        style={responses[item.id] === rating.value ? {
                          borderColor: domainColors[currentDomain as keyof typeof domainColors]?.primary || '#3B82F6',
                          backgroundColor: `${domainColors[currentDomain as keyof typeof domainColors]?.primary || '#3B82F6'}10`
                        } : {}}
                        onClick={(e) => {
                          e.preventDefault();
                          handleRatingChange(item.id, rating.value.toString());
                        }}
                      >
                        <RadioGroupItem 
                          value={rating.value.toString()} 
                          id={`question-${item.id}-rating-${rating.value}`}
                          className="pointer-events-none border-2 bg-transparent data-[state=checked]:border-current data-[state=checked]:text-current"
                          style={responses[item.id] === rating.value ? {
                            borderColor: domainColors[currentDomain as keyof typeof domainColors]?.primary || '#3B82F6',
                            color: domainColors[currentDomain as keyof typeof domainColors]?.primary || '#3B82F6'
                          } : {}}
                        />
                        <span className="flex-1 cursor-pointer text-sm select-none">
                          <span className="font-medium">{rating.value}.</span> {rating.label}
                        </span>
                      </motion.label>
                    ))}
                  </RadioGroup>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentDomainIndex === 0}
          className="flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>
        
        <Button
          onClick={handleNext}
          disabled={!allDomainQuestionsAnswered}
          className="flex items-center gap-2"
        >
          {currentDomainIndex === totalDomains - 1 ? (
            <>
              Complete Assessment
              <Check className="w-4 h-4" />
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}