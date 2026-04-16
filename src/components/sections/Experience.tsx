import { motion } from 'framer-motion';
import { Briefcase, Calendar, TrendingUp } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack';

const experiences = [
  {
    title: 'Fixed Income Data Analyst',
    company: 'London Stock Exchange Group (Refinitiv)',
    period: 'May 2022 – Aug 2024',
    highlights: [
      'Analysed and validated 500+ fixed income securities weekly, resolving 20+ exceptions to improve pricing and reference data quality for downstream valuation and risk systems',
      'Reduced operational risk by ~15% by introducing structured reconciliation frameworks across fixed income datasets used in reporting and pricing',
      'Maintained 100% SLA compliance for critical data deliveries supporting institutional investors including BlackRock and Fidelity Investments',
      'Processed and verified 1,000+ annual credit rating updates from Moody’s, S&P, Fitch, and DBRS Morningstar, ensuring issuer- and instrument-level consistency for credit risk assessment',
      'Developed 50+ automated validation rules in Excel and Power BI, cutting manual review time by ~30% and improving early detection of pricing anomalies',
      'Documented 75+ fixed income data fields and controls, reducing onboarding time for new analysts by ~40% and strengthening audit readiness'
    ],
    metrics: ['500+', '15%', '100%']
  }
];

const Experience = () => {
  return (
    <section id="experience" className="pt-24 pb-12 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
            <span className="text-gradient">Work Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Delivering accurate fixed income and market data while reducing operational risk and improving analytics for institutional investors.
          </p>
        </motion.div>

        <ScrollStack
          useWindowScroll={true}
          itemDistance={20}
          itemStackDistance={15}
          stackPosition="25%"
          scaleEndPosition="15%"
          baseScale={0.9}
          itemScale={0.02}
          rotationAmount={2}
          blurAmount={0.5}
          className="max-w-4xl mx-auto"
        >
          {experiences.map((exp, index) => (
            <ScrollStackItem key={index}>
              <div className="glass-card rounded-2xl p-6 sm:p-8 hover-lift relative overflow-hidden" style={{ background: 'hsl(var(--card) / 0.98)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}>
                {/* Gradient border effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/25 via-primary/15 to-transparent" />
                
                <div className="relative z-10 flex flex-col">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
                          <Briefcase className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-display font-semibold text-foreground">
                          {exp.title}
                        </h3>
                      </div>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground shrink-0">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-body">{exp.period}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {exp.metrics.map((metric, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30"
                      >
                        <TrendingUp className="w-3.5 h-3.5 text-primary" />
                        <span className="text-sm font-display font-semibold text-primary">{metric}</span>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3 flex-grow">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex gap-3 text-muted-foreground font-body text-sm sm:text-base">
                        <span className="text-primary mt-1.5 shrink-0">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
};

export default Experience;
