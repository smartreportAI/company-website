"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { User, Calendar, Package, Activity, CheckCircle2, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type ReferenceRange = { min: number | null; max: number | null } | null;
export type Parameter = {
  testName: string;
  value: number;
  unit: string;
  referenceRange: ReferenceRange;
};
export type Profile = { profileName: string; parameters: Parameter[] };
export type AIAssessment = {
  healthScore: number;
  overallRecommendations: string[];
};
export type ReportData = {
  patientId: string | null;
  patientName: string | null;
  age: number | null;
  gender: string | null;
  labId: string | null;
  reportId: string | null;
  reportDate: string | null;
  packageName: string | null;
  profiles: Profile[];
  aiAssessment: AIAssessment | null;
};

export type ParsedReportResponse = {
  tenantId: string;
  output: string;
  reportData: ReportData;
};

function formatRange(range: ReferenceRange): string {
  if (!range) return "—";
  const { min, max } = range;
  if (min != null && max != null) return `${min} – ${max}`;
  if (min != null) return `≥ ${min}`;
  if (max != null) return `≤ ${max}`;
  return "—";
}

function getValueStatus(value: number, range: ReferenceRange): "normal" | "high" | "low" | "n/a" {
  if (!range) return "n/a";
  const { min, max } = range;
  if (min != null && value < min) return "low";
  if (max != null && value > max) return "high";
  return "normal";
}

function healthScoreColor(score: number): string {
  if (score >= 70) return "text-primary";
  if (score >= 50) return "text-amber-600 dark:text-amber-400";
  return "text-destructive";
}

export function ParsedReportView({ data }: { data: ParsedReportResponse }) {
  const rd = data.reportData;
  if (!rd) return null;

  return (
    <motion.div
      id="parsed-report"
      className="mt-12 space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
        Report summary
      </h3>

      {/* Patient & report summary */}
      <Card className="border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="h-5 w-5 text-primary" />
            Patient & report
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            {rd.patientName && (
              <div>
                <span className="text-muted-foreground">Name</span>
                <p className="font-medium text-foreground">{rd.patientName}</p>
              </div>
            )}
            {rd.age != null && (
              <div>
                <span className="text-muted-foreground">Age</span>
                <p className="font-medium text-foreground">{rd.age} years</p>
              </div>
            )}
            {rd.gender && (
              <div>
                <span className="text-muted-foreground">Gender</span>
                <p className="font-medium text-foreground">{rd.gender}</p>
              </div>
            )}
            {rd.reportDate && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <span className="text-muted-foreground">Report date</span>
                  <p className="font-medium text-foreground">{rd.reportDate}</p>
                </div>
              </div>
            )}
            {rd.packageName && (
              <div className="flex items-center gap-2 sm:col-span-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <div>
                  <span className="text-muted-foreground">Package</span>
                  <p className="font-medium text-foreground">{rd.packageName}</p>
                </div>
              </div>
            )}
            {rd.labId && (
              <div>
                <span className="text-muted-foreground">Lab ID</span>
                <p className="font-mono text-foreground">{rd.labId}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Health score */}
      {rd.aiAssessment != null && (
        <Card className="border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="h-5 w-5 text-primary" />
              AI health score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-6">
              <div
                className={cn(
                  "flex h-20 w-20 items-center justify-center rounded-full border-4 border-primary/30 bg-primary/10 font-display text-2xl font-bold",
                  healthScoreColor(rd.aiAssessment.healthScore)
                )}
              >
                {rd.aiAssessment.healthScore}
              </div>
              <p className="text-sm text-muted-foreground">
                Out of 100 — based on report parameters and reference ranges.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Profiles — each profile as a table */}
      <div className="space-y-6">
        <h4 className="font-display text-lg font-semibold text-foreground">
          Test results
        </h4>
        {rd.profiles?.map((profile, idx) => (
          <Card key={idx} className="overflow-hidden">
            <CardHeader className="bg-muted/30 py-4">
              <CardTitle className="text-base">{profile.profileName}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/20">
                      <th className="px-4 py-3 text-left font-medium text-foreground">
                        Test
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-foreground">
                        Value
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                        Unit
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                        Reference
                      </th>
                      <th className="w-24 px-4 py-3 text-center font-medium text-muted-foreground">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {profile.parameters.map((param, pidx) => {
                      const status = getValueStatus(param.value, param.referenceRange);
                      return (
                        <tr
                          key={pidx}
                          className={cn(
                            "border-b border-border/50",
                            status === "high" && "bg-destructive/5",
                            status === "low" && "bg-destructive/5"
                          )}
                        >
                          <td className="px-4 py-3 font-medium text-foreground">
                            {param.testName}
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-medium">
                            {param.value}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {param.unit}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {formatRange(param.referenceRange)}
                          </td>
                          <td className="px-4 py-3 text-center">
                            {status === "normal" && (
                              <CheckCircle2 className="inline-block h-4 w-4 text-primary" aria-label="In range" />
                            )}
                            {status === "high" && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">
                                <AlertCircle className="h-3 w-3" /> High
                              </span>
                            )}
                            {status === "low" && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">
                                <AlertCircle className="h-3 w-3" /> Low
                              </span>
                            )}
                            {status === "n/a" && (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI recommendations */}
      {rd.aiAssessment && rd.aiAssessment.overallRecommendations.length > 0 && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Recommendations
            </CardTitle>
            <CardDescription>
              Based on AI assessment of this report
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {rd.aiAssessment.overallRecommendations.map((rec, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm text-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
