'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import { Calendar as CalIcon, ChevronLeft, ChevronRight } from 'lucide-react';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const EVENT_COLORS: Record<string, string> = {
  exam: 'bg-red-500/20 text-red-400 border-red-500/30',
  holiday: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  event: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  result: 'bg-green-500/20 text-green-400 border-green-500/30',
  general: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
};

// Demo calendar events (static for offline mode)
const demoEvents = [
  { id: 1, title: 'Classes Begin', event_type: 'event', start_date: '2025-06-15', end_date: '2025-06-15' },
  { id: 2, title: 'Unit Test 1', event_type: 'exam', start_date: '2025-07-20', end_date: '2025-07-25' },
  { id: 3, title: 'Independence Day', event_type: 'holiday', start_date: '2025-08-15', end_date: '2025-08-15' },
  { id: 4, title: 'Mid Term Exam', event_type: 'exam', start_date: '2025-09-15', end_date: '2025-09-20' },
  { id: 5, title: 'Dussehra', event_type: 'holiday', start_date: '2025-10-02', end_date: '2025-10-03' },
  { id: 6, title: 'Diwali Vacation', event_type: 'holiday', start_date: '2025-10-20', end_date: '2025-11-03' },
  { id: 7, title: 'Unit Test 2', event_type: 'exam', start_date: '2025-11-20', end_date: '2025-11-25' },
  { id: 8, title: 'Annual Day', event_type: 'event', start_date: '2025-12-20', end_date: '2025-12-20' },
  { id: 9, title: 'Christmas Break', event_type: 'holiday', start_date: '2025-12-25', end_date: '2026-01-01' },
  { id: 10, title: 'Pre-Board Exam (10th)', event_type: 'exam', start_date: '2026-01-15', end_date: '2026-01-25' },
  { id: 11, title: 'Final Exam', event_type: 'exam', start_date: '2026-02-20', end_date: '2026-03-05' },
  { id: 12, title: 'SSC Board Exam', event_type: 'exam', start_date: '2026-03-01', end_date: '2026-03-25' },
  { id: 13, title: 'Results Declaration', event_type: 'result', start_date: '2026-04-15', end_date: '2026-04-15' },
];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 5, 1)); // June 2025 to show events

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return demoEvents.filter(e => {
      const start = e.start_date;
      const end = e.end_date || e.start_date;
      return dateStr >= start && dateStr <= end;
    });
  };

  const upcomingEvents = demoEvents
    .filter(e => new Date(e.start_date) >= new Date(year, month, 1))
    .sort((a, b) => a.start_date.localeCompare(b.start_date))
    .slice(0, 8);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24">
        <section className="py-20 relative overflow-hidden">
          <div className="orb w-[500px] h-[500px] bg-accent -right-40 top-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <AnimatedSection className="text-center max-w-3xl mx-auto">
              <p className="text-gold text-sm font-medium tracking-widest uppercase mb-3">Academic Calendar</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Your <span className="gradient-text">Academic Year</span> at a Glance
              </h1>
              <p className="text-muted text-lg">Stay updated with all important dates, exams, holidays, and events for 2025-26.</p>
            </AnimatedSection>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Calendar Grid */}
              <AnimatedSection className="lg:col-span-2">
                <div className="premium-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-white/5 transition-colors text-muted hover:text-foreground">
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <h2 className="text-xl font-bold">{MONTHS[month]} {year}</h2>
                    <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-white/5 transition-colors text-muted hover:text-foreground">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
                      <div key={d} className="text-center text-xs text-muted font-medium py-2">{d}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const events = getEventsForDay(day);
                      const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
                      return (
                        <div key={day} className={`min-h-[60px] p-1.5 rounded-lg border transition-colors ${
                          isToday ? 'border-gold/30 bg-gold/5' : events.length > 0 ? 'border-white/10 bg-white/[0.02]' : 'border-transparent'
                        }`}>
                          <span className={`text-xs font-medium ${isToday ? 'text-gold' : 'text-muted'}`}>{day}</span>
                          {events.slice(0, 2).map(ev => (
                            <div key={ev.id} className={`mt-0.5 px-1 py-0.5 rounded text-[9px] truncate border ${EVENT_COLORS[ev.event_type] || EVENT_COLORS.general}`}>
                              {ev.title}
                            </div>
                          ))}
                          {events.length > 2 && <p className="text-[9px] text-muted mt-0.5">+{events.length - 2} more</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AnimatedSection>

              {/* Upcoming Events */}
              <AnimatedSection direction="right">
                <div className="premium-card p-6">
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <CalIcon className="w-5 h-5 text-gold" /> Upcoming Events
                  </h3>
                  <div className="space-y-3">
                    {upcomingEvents.map(ev => (
                      <div key={ev.id} className={`p-3 rounded-xl border ${EVENT_COLORS[ev.event_type] || EVENT_COLORS.general}`}>
                        <p className="font-medium text-sm">{ev.title}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(ev.start_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          {ev.end_date !== ev.start_date && ` — ${new Date(ev.end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <p className="text-xs text-muted mb-3 font-medium">Event Types</p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries({ exam: 'Exam', holiday: 'Holiday', event: 'Event', result: 'Result' }).map(([k, v]) => (
                        <span key={k} className={`px-2 py-1 rounded text-xs border ${EVENT_COLORS[k]}`}>{v}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
