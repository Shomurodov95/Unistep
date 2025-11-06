"use client"

import { useState } from "react"
import { AuthProvider } from "@/components/auth/auth-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { SubjectSelector } from "@/components/bmba/subject-selector"
import { TestInterface } from "@/components/bmba/test-interface"
import { TestResults } from "@/components/bmba/test-results"

type TestState = "selection" | "testing" | "results"

export default function BMBAPage() {
  const [testState, setTestState] = useState<TestState>("selection")
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])
  const [testResults, setTestResults] = useState<any>(null)

  const handleStartTest = (subjects: string[]) => {
    setSelectedSubjects(subjects)
    setTestState("testing")
  }

  const handleFinishTest = (results: any) => {
    setTestResults(results)
    setTestState("results")
  }

  const handleRetakeTest = () => {
    setTestState("selection")
    setSelectedSubjects([])
    setTestResults(null)
  }

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-8">
              {/* Page Header */}
              {testState === "selection" && (
                <div className="text-center space-y-4">
                  <h1 className="text-3xl lg:text-4xl font-bold">BMBA Test</h1>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Bakalavriat mutaxassisliklari bo'yicha bilim va ko'nikmalarni baholash testi. 90 ta savol, 3 soat
                    vaqt.
                  </p>
                </div>
              )}

              {/* Content based on state */}
              {testState === "selection" && <SubjectSelector onStartTest={handleStartTest} />}

              {testState === "testing" && (
                <TestInterface selectedSubjects={selectedSubjects} onFinishTest={handleFinishTest} />
              )}

              {testState === "results" && testResults && (
                <TestResults results={testResults} onRetakeTest={handleRetakeTest} />
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
