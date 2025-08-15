"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Download, RefreshCw, TrendingUp, Award, FileText } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Sector,
  RadialBarChart,
  RadialBar
} from "recharts";
import { assessmentItems, assessmentDomains, getScoreInterpretation, domainColors, type DomainScore } from "@/lib/assessment-data";

interface AssessmentResultsProps {
  responses: Record<number, number>;
  onRetake: () => void;
}

export function AssessmentResults({ responses, onRetake }: AssessmentResultsProps) {
  // Calculate domain scores
  const domainScores: DomainScore[] = assessmentDomains.map(domain => {
    const domainItems = assessmentItems.filter(item => item.domain === domain);
    const domainResponses = domainItems
      .map(item => responses[item.id])
      .filter(score => score !== undefined);
    
    const average = domainResponses.length > 0
      ? domainResponses.reduce((sum, score) => sum + score, 0) / domainResponses.length
      : 0;
    
    return {
      domain,
      score: parseFloat(average.toFixed(2)),
      itemCount: domainResponses.length
    };
  });

  // Calculate overall score
  const overallScore = parseFloat(
    (domainScores.reduce((sum, d) => sum + d.score, 0) / domainScores.length).toFixed(2)
  );
  const overallInterpretation = getScoreInterpretation(overallScore);

  // Prepare data for charts
  const radarData = domainScores.map(d => ({
    domain: d.domain.split(" ")[0], // Shortened for radar chart
    score: d.score,
    fullDomain: d.domain
  }));

  const barData = domainScores.map(d => ({
    ...d,
    interpretation: getScoreInterpretation(d.score).level
  }));

  // Color mapping for scores
  const getBarColor = (score: number) => {
    if (score >= 4.6) return "#10b981"; // green
    if (score >= 3.6) return "#3b82f6"; // blue
    if (score >= 2.6) return "#f59e0b"; // yellow
    return "#ef4444"; // red
  };

  // Get domain-specific color
  const getDomainColor = (domain: string) => {
    return domainColors[domain as keyof typeof domainColors]?.primary || "#3b82f6";
  };

  const exportResults = () => {
    const resultsData = {
      assessmentDate: new Date().toISOString(),
      overallScore,
      domainScores,
      responses,
      interpretation: overallInterpretation
    };
    
    const blob = new Blob([JSON.stringify(resultsData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-readiness-assessment-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const exportPDF = async () => {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    
    // Add header
    pdf.setFontSize(24);
    pdf.setTextColor(31, 41, 55);
    pdf.text('AI Readiness Assessment Report', pageWidth / 2, 20, { align: 'center' });
    
    // Add date
    pdf.setFontSize(10);
    pdf.setTextColor(107, 114, 128);
    pdf.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth / 2, 28, { align: 'center' });
    
    // Add overall score
    pdf.setFontSize(18);
    pdf.setTextColor(31, 41, 55);
    pdf.text('Overall Score', pageWidth / 2, 45, { align: 'center' });
    
    pdf.setFontSize(36);
    pdf.setTextColor(59, 130, 246);
    pdf.text(overallScore.toString(), pageWidth / 2, 60, { align: 'center' });
    
    pdf.setFontSize(14);
    pdf.setTextColor(107, 114, 128);
    pdf.text(overallInterpretation.level, pageWidth / 2, 70, { align: 'center' });
    
    // Add interpretation
    pdf.setFontSize(10);
    const splitText = pdf.splitTextToSize(overallInterpretation.description, pageWidth - 40);
    pdf.text(splitText, 20, 85);
    
    // Add domain scores
    let yPosition = 110;
    pdf.setFontSize(16);
    pdf.setTextColor(31, 41, 55);
    pdf.text('Domain Scores', 20, yPosition);
    yPosition += 15;
    
    domainScores.forEach((domain) => {
      const interpretation = getScoreInterpretation(domain.score);
      const color = domainColors[domain.domain as keyof typeof domainColors];
      
      // Domain name
      pdf.setFontSize(12);
      pdf.setTextColor(31, 41, 55);
      pdf.text(domain.domain, 20, yPosition);
      
      // Score
      pdf.setFontSize(10);
      pdf.text(`${domain.score}/5.0 - ${interpretation.level}`, pageWidth - 50, yPosition);
      
      // Progress bar
      pdf.setDrawColor(229, 231, 235);
      pdf.setLineWidth(0.5);
      pdf.line(20, yPosition + 2, pageWidth - 20, yPosition + 2);
      
      // Filled progress
      const barWidth = (pageWidth - 40) * (domain.score / 5);
      pdf.setDrawColor(...hexToRgb(color.primary));
      pdf.setLineWidth(2);
      pdf.line(20, yPosition + 2, 20 + barWidth, yPosition + 2);
      
      yPosition += 20;
      
      // Add new page if needed
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = 30;
      }
    });
    
    // Save the PDF
    pdf.save(`ai-readiness-assessment-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  // Helper function to convert hex to RGB
  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
      ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
      : [0, 0, 0];
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-2 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-3xl">Assessment Results</CardTitle>
                <CardDescription className="text-lg mt-2">
                  Your AI Readiness Score
                </CardDescription>
              </div>
              <Award className="w-12 h-12 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="text-center mb-8">
              <div className="relative inline-block">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.8 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full blur-3xl opacity-20"></div>
                  <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl">
                    <div className="text-7xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      {overallScore}
                    </div>
                    <Badge className={`text-lg px-4 py-2 ${overallInterpretation.color}`}>
                      {overallInterpretation.level}
                    </Badge>
                  </div>
                </motion.div>
              </div>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg"
              >
                {overallInterpretation.description}
              </motion.p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button onClick={exportPDF} variant="default" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <FileText className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button onClick={exportResults} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button onClick={onRetake} variant="outline">
                <RefreshCw className="w-4 h-4 mr-2" />
                Retake Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1">
          <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
          <TabsTrigger value="radar" className="text-xs sm:text-sm">Radar</TabsTrigger>
          <TabsTrigger value="comparison" className="text-xs sm:text-sm">Compare</TabsTrigger>
          <TabsTrigger value="insights" className="text-xs sm:text-sm">Insights</TabsTrigger>
          <TabsTrigger value="detailed" className="text-xs sm:text-sm">Details</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Domain Scores</CardTitle>
              <CardDescription>Performance across all competency domains</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full h-[300px] sm:h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 30, left: 50, bottom: 120 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="domain" 
                    angle={-45} 
                    textAnchor="end" 
                    height={120}
                    interval={0}
                    tick={{ fontSize: 14, fontWeight: 500 }}
                  />
                  <YAxis 
                    domain={[0, 5]} 
                    ticks={[1, 2, 3, 4, 5]}
                    tick={{ fontSize: 14, fontWeight: 500 }}
                    label={{ value: 'Score', angle: -90, position: 'insideLeft', style: { fontSize: 16, fontWeight: 600 } }}
                  />
                  <Tooltip />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getDomainColor(entry.domain)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="radar" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Competency Radar</CardTitle>
              <CardDescription>Visual representation of strengths and gaps</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={500}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e0e0e0" />
                  <PolarAngleAxis 
                    dataKey="domain" 
                    tick={{ fontSize: 14, fontWeight: 500 }}
                    className="text-gray-700 dark:text-gray-300"
                  />
                  <PolarRadiusAxis 
                    domain={[0, 5]} 
                    ticks={[1, 2, 3, 4, 5]}
                    tick={{ fontSize: 12 }}
                  />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.6}
                  />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload[0]) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-white dark:bg-gray-800 p-3 border rounded-lg shadow-lg">
                            <p className="font-semibold">{data.fullDomain}</p>
                            <p className="text-sm">Score: {data.score}/5.0</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Distribution</CardTitle>
              <CardDescription>Visual breakdown of your scores across all domains</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-semibold mb-4 text-center">Score Distribution</h4>
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={domainScores}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ domain, score }) => `${domain.split(" ")[0]}: ${score}`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="score"
                      >
                        {domainScores.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={getDomainColor(entry.domain)} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-4 text-center">Radial Progress</h4>
                  <ResponsiveContainer width="100%" height={350}>
                    <RadialBarChart 
                      cx="50%" 
                      cy="50%" 
                      innerRadius="30%" 
                      outerRadius="90%" 
                      data={domainScores}
                      barSize={25}
                    >
                      <RadialBar
                        dataKey="score"
                        cornerRadius={10}
                        fill="#82ca9d"
                        label={false}
                      >
                        {domainScores.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={getDomainColor(entry.domain)} />
                        ))}
                      </RadialBar>
                      <Tooltip />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Score Progression</CardTitle>
              <CardDescription>Domain scores visualized as a journey</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={domainScores} margin={{ top: 20, right: 30, left: 20, bottom: 120 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="domain" 
                    angle={-45} 
                    textAnchor="end" 
                    height={120}
                    interval={0}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    domain={[0, 5]}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" />
                  <Line type="monotone" dataKey="score" stroke="#1e40af" strokeWidth={3} dot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Maturity Matrix</CardTitle>
                <CardDescription>Your position in the AI readiness journey</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {domainScores.map((domain) => {
                    const interpretation = getScoreInterpretation(domain.score);
                    const percentage = (domain.score / 5) * 100;
                    return (
                      <div key={domain.domain} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{domain.domain}</span>
                          <span className={interpretation.color}>{interpretation.level}</span>
                        </div>
                        <div className="relative h-8 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="absolute h-full rounded-full"
                            style={{
                              background: `linear-gradient(to right, ${
                                domain.score < 2.6 ? '#ef4444' :
                                domain.score < 3.6 ? '#f59e0b' :
                                domain.score < 4.6 ? '#3b82f6' : '#10b981'
                              }, ${
                                domain.score < 2.6 ? '#dc2626' :
                                domain.score < 3.6 ? '#d97706' :
                                domain.score < 4.6 ? '#2563eb' : '#059669'
                              })`
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center text-white font-semibold text-sm">
                            {domain.score}/5.0
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Readiness Gauge</CardTitle>
                <CardDescription>Overall AI implementation readiness</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 200 200" className="transform -rotate-90">
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="20"
                      className="text-gray-200 dark:text-gray-700"
                    />
                    <motion.circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke={getBarColor(overallScore)}
                      strokeWidth="20"
                      strokeDasharray={`${(overallScore / 5) * 502.65} 502.65`}
                      initial={{ strokeDasharray: "0 502.65" }}
                      animate={{ strokeDasharray: `${(overallScore / 5) * 502.65} 502.65` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-4xl font-bold">{overallScore}</div>
                    <div className="text-sm text-muted-foreground">out of 5.0</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
              <CardDescription>AI-powered analysis of your assessment results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    🎯 Primary Focus Area
                  </h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    Based on your assessment, <strong>{domainScores.sort((a, b) => a.score - b.score)[0].domain}</strong> requires 
                    the most immediate attention. Improving this area will have the greatest impact on your overall AI readiness.
                  </p>
                </div>
                
                <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                    💪 Leverage Your Strengths
                  </h4>
                  <p className="text-sm text-green-800 dark:text-green-200">
                    Your strong performance in <strong>{domainScores.sort((a, b) => b.score - a.score)[0].domain}</strong> provides 
                    a solid foundation. Use this strength to drive improvements in other areas.
                  </p>
                </div>
                
                <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg border border-purple-200 dark:border-purple-800">
                  <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
                    🚀 Quick Wins
                  </h4>
                  <p className="text-sm text-purple-800 dark:text-purple-200">
                    Focus on domains scoring between 2.6-3.5 for quick wins. Small improvements here can rapidly elevate your 
                    organization to the next maturity level.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detailed" className="space-y-4 mt-6">
          {domainScores.map((domain, index) => {
            const interpretation = getScoreInterpretation(domain.score);
            return (
              <motion.div
                key={domain.domain}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{domain.domain}</CardTitle>
                      <Badge className={interpretation.color}>
                        {domain.score}/5.0
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Progress value={(domain.score / 5) * 100} className="h-3 mb-3" />
                    <p className="text-sm text-muted-foreground mb-2">
                      {interpretation.level}: {interpretation.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      <span>Based on {domain.itemCount} responses</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
          <CardDescription>Recommendations based on your assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <h4 className="font-semibold mb-2">Priority Areas</h4>
              <ul className="space-y-2">
                {domainScores
                  .filter(d => d.score < 3.6)
                  .sort((a, b) => a.score - b.score)
                  .slice(0, 3)
                  .map(d => (
                    <li key={d.domain} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full" />
                      <span className="text-sm">
                        Focus on improving <strong>{d.domain}</strong> (currently {d.score}/5.0)
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <h4 className="font-semibold mb-2">Strengths to Leverage</h4>
              {domainScores.filter(d => d.score >= 3.6).length > 0 ? (
                <ul className="space-y-2">
                  {domainScores
                    .filter(d => d.score >= 3.6)
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 3)
                    .map(d => (
                      <li key={d.domain} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm">
                          <strong>{d.domain}</strong> is a strength ({d.score}/5.0)
                        </span>
                      </li>
                    ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                  No domains currently scoring above 3.6/5.0. Focus on building foundational capabilities across all domains to establish your strengths! 🚀
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}