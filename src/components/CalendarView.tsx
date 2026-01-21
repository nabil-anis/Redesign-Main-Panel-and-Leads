import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { AddTaskModal } from './AddTaskModal';

interface CalendarEvent {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  color: 'cyan' | 'red' | 'blue' | 'green' | 'purple' | 'orange';
  assignedTo?: string;
}

export function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // January 2026
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Sample events
  const events: CalendarEvent[] = [
    {
      id: '1',
      title: 'Exam',
      startDate: new Date(2026, 0, 5),
      endDate: new Date(2026, 0, 5),
      color: 'cyan',
    },
    {
      id: '2',
      title: 'Absolute',
      startDate: new Date(2026, 0, 5),
      endDate: new Date(2026, 0, 10),
      color: 'cyan',
    },
    {
      id: '3',
      title: 'Exam',
      startDate: new Date(2026, 0, 11),
      endDate: new Date(2026, 0, 11),
      color: 'cyan',
    },
    {
      id: '4',
      title: 'Absolute',
      startDate: new Date(2026, 0, 11),
      endDate: new Date(2026, 0, 15),
      color: 'cyan',
    },
    {
      id: '5',
      title: 'Assigned to Jake',
      startDate: new Date(2026, 0, 14),
      endDate: new Date(2026, 0, 17),
      color: 'red',
    },
    {
      id: '6',
      title: 'Absolute',
      startDate: new Date(2026, 0, 15),
      endDate: new Date(2026, 0, 15),
      color: 'cyan',
    },
    {
      id: '7',
      title: 'Shaving Tour',
      startDate: new Date(2026, 0, 15),
      endDate: new Date(2026, 0, 16),
      color: 'cyan',
    },
    {
      id: '8',
      title: 'Absolute',
      startDate: new Date(2026, 0, 15),
      endDate: new Date(2026, 0, 15),
      color: 'cyan',
    },
    {
      id: '9',
      title: 'Exam',
      startDate: new Date(2026, 0, 18),
      endDate: new Date(2026, 0, 23),
      color: 'cyan',
    },
    {
      id: '10',
      title: 'Assigned to Jake',
      startDate: new Date(2026, 0, 19),
      endDate: new Date(2026, 0, 21),
      color: 'red',
    },
    {
      id: '11',
      title: 'Assigned to Anderson',
      startDate: new Date(2026, 0, 23),
      endDate: new Date(2026, 0, 24),
      color: 'cyan',
    },
    {
      id: '12',
      title: 'Absolute',
      startDate: new Date(2026, 0, 25),
      endDate: new Date(2026, 0, 28),
      color: 'cyan',
    },
    {
      id: '13',
      title: 'Assigned to Anderson',
      startDate: new Date(2026, 0, 25),
      endDate: new Date(2026, 0, 27),
      color: 'cyan',
    },
  ];

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date(2026, 0, 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const totalCells = Math.ceil((daysInMonth + firstDay) / 7) * 7;

  const getEventsForDate = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return events.filter(event => {
      const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
      const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
      const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      return checkDate >= eventStart && checkDate <= eventEnd;
    });
  };

  const getEventPosition = (event: CalendarEvent, day: number) => {
    const currentDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
    const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
    
    const isStart = currentDay.getTime() === eventStart.getTime();
    const isEnd = currentDay.getTime() === eventEnd.getTime();
    
    return { isStart, isEnd };
  };

  const getEventColorClass = (color: string) => {
    switch (color) {
      case 'cyan':
        return 'bg-cyan-400 text-white';
      case 'red':
        return 'bg-red-500 text-white';
      case 'blue':
        return 'bg-blue-500 text-white';
      case 'green':
        return 'bg-green-500 text-white';
      case 'purple':
        return 'bg-purple-500 text-white';
      case 'orange':
        return 'bg-orange-500 text-white';
      default:
        return 'bg-gray-400 text-white';
    }
  };

  const isToday = (day: number) => {
    const today = new Date();
    const cellDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return cellDate.toDateString() === today.toDateString();
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Calendar</h1>
            <p className="text-gray-500 mt-1">Manage your appointments and tasks</p>
          </div>
          <button
            onClick={() => setShowAddTaskModal(true)}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            <span>Add Task</span>
          </button>
        </div>

        {/* Month Navigation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <button
              onClick={goToToday}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              TODAY
            </button>
            <div className="flex items-center gap-4">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} className="text-gray-600" />
              </button>
              <h2 className="text-xl font-semibold text-gray-900 min-w-[180px] text-center">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} className="text-gray-600" />
              </button>
            </div>
            <div className="w-[72px]"></div> {/* Spacer for alignment */}
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Day Headers */}
        <div className="grid grid-cols-7 border-b border-gray-200">
          {dayNames.map((day) => (
            <div
              key={day}
              className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {Array.from({ length: totalCells }, (_, index) => {
            const day = index - firstDay + 1;
            const isValidDay = day > 0 && day <= daysInMonth;
            const dayEvents = isValidDay ? getEventsForDate(day) : [];
            const today = isValidDay && isToday(day);

            return (
              <div
                key={index}
                className={`min-h-[120px] border-r border-b border-gray-200 p-2 ${
                  !isValidDay ? 'bg-gray-50' : ''
                } ${today ? 'bg-cyan-50' : ''}`}
              >
                {isValidDay && (
                  <>
                    <div className="flex justify-between items-start mb-1">
                      <span
                        className={`text-sm font-medium ${
                          today ? 'bg-cyan-500 text-white w-6 h-6 rounded-full flex items-center justify-center' : 'text-gray-700'
                        }`}
                      >
                        {day}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {dayEvents.map((event) => {
                        const { isStart, isEnd } = getEventPosition(event, day);
                        return (
                          <div
                            key={event.id}
                            className={`px-2 py-1 text-xs font-medium truncate ${getEventColorClass(
                              event.color
                            )} ${isStart ? 'rounded-l' : ''} ${isEnd ? 'rounded-r' : ''}`}
                            title={event.title}
                          >
                            {isStart ? event.title : ''}
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Event Types</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-cyan-400 rounded"></div>
            <span className="text-sm text-gray-600">Regular Tasks</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-600">Urgent Tasks</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-600">Meetings</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-600">Completed</span>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddTaskModal && <AddTaskModal onClose={() => setShowAddTaskModal(false)} />}
    </div>
  );
}
