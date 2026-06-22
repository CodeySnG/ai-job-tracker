import { prisma } from '@/lib/prisma'
import { createJobApplication } from './actions'
import { SubmitButton } from './components/SubmitButton'

export default async function Home() {
  const applications = await prisma.jobApplication.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950">
      {/* Hero Header */}
      <header className="gradient-bg text-white py-12 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold tracking-tight mb-3">
            AI Job Application Tracker
          </h1>
          <p id="at-banner" className="text-xl text-indigo-100 dark:text-indigo-200 max-w-2xl mx-auto">
            Track and analyze your job applications with AI-powered match scores and tailored insights
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left Column - Form */}
          <div className="lg:col-span-3">
            <div className="w-full max-w-2xl mx-auto">
              <section className="bg-card rounded-2xl shadow-xl border border-border p-8 card-hover">
                <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
                  Add New Application
                </h2>
                
                <form action={createJobApplication} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div id="na-form">
                      <label htmlFor="companyName" className="block text-sm font-semibold text-foreground mb-2">
                        Company Name
                      </label>
                      <input 
                        type="text" 
                        name="companyName" 
                        id="companyName" 
                        required 
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 transition-all card-hover"
                        placeholder="Acme Corp"
                      />
                    </div>
                    <div id="na-form">
                      <label htmlFor="jobTitle" className="block text-sm font-semibold text-foreground mb-2">
                        Job Title
                      </label>
                      <input 
                        type="text" 
                        name="jobTitle" 
                        id="jobTitle" 
                        required 
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 transition-all card-hover"
                        placeholder="Senior Frontend Engineer"
                      />
                    </div>
                  </div>
                  
                  <div id="na-form">
                    <label htmlFor="jobUrl" className="block text-sm font-semibold text-foreground mb-2">
                      Job Posting URL (Optional)
                    </label>
                    <input 
                      type="url" 
                      name="jobUrl" 
                      id="jobUrl" 
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 transition-all card-hover"
                      placeholder="https://..."
                    />
                  </div>

                  <div id="na-form">
                    <label htmlFor="jobDescription" className="block text-sm font-semibold text-foreground mb-2">
                      Job Description
                    </label>
                    <textarea 
                      name="jobDescription" 
                      id="jobDescription" 
                      rows={6} 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 transition-all resize-none card-hover"
                      placeholder="Paste the full job description here..."
                    />
                  </div>

                  <div id="na-form">
                    <label htmlFor="resumeText" className="block text-sm font-semibold text-foreground mb-2">
                      Your Resume Text
                    </label>
                    <textarea 
                      name="resumeText" 
                      id="resumeText" 
                      rows={6} 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 transition-all resize-none card-hover"
                      placeholder="Paste your resume text here..."
                    />
                  </div>

                  <SubmitButton />
                </form>
              </section>
            </div>
          </div>

          {/* Right Column - Applications List */}
          <div className="lg:col-span-2">
            <section className="bg-card rounded-2xl shadow-xl border border-border p-8 lg:sticky lg:top-8 card-hover">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
                Your Applications
              </h2>

              {applications.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted font-medium">No applications tracked yet</p>
                  <p className="text-sm text-muted mt-1">Add one to get started!</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[calc(100vh-12rem)] overflow-y-auto pr-2">
                  {applications.map((app) => (
                    <div 
                      key={app.id} 
                      className="bg-card p-5 rounded-xl border border-border card-hover"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                            {app.jobTitle}
                          </h3>
                          <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-1">
                            {app.companyName}
                          </p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-bold whitespace-nowrap ${
                          (app.matchScore || 0) >= 80 ? 'bg-success/20 text-success dark:bg-success/30 dark:text-success' :
                          (app.matchScore || 0) >= 60 ? 'bg-warning/20 text-warning dark:bg-warning/30 dark:text-warning' :
                          'bg-error/20 text-error dark:bg-error/30 dark:text-error'
                        }`}>
                          {app.matchScore !== null ? `${app.matchScore}%` : 'N/A'}
                        </div>
                      </div>

                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                        {new Date(app.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>

                      {app.jobUrl && (
                        <a 
                          href={app.jobUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-flex items-center gap-1 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium mb-3"
                        >
                          View Posting ↗
                        </a>
                      )}

                      {app.aiNotes && (
                        <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900 p-3 rounded-lg mt-3">
                          <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-1">
                            AI Analysis
                          </p>
                          <p className="text-sm text-indigo-900 dark:text-indigo-200 leading-relaxed whitespace-pre-wrap">
                            {app.aiNotes}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-muted text-sm">
        <p>Built with Next.js, Tailwind CSS, and OpenAI</p>
      </footer>
    </div>
  )
}